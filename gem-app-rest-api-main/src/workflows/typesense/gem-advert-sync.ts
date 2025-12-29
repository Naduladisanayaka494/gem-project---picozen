import {
    WorkflowEntrypoint,
    WorkflowEvent,
    WorkflowStep
} from 'cloudflare:workers';
import { initialSetup } from '@/util';
import * as Sentry from '@sentry/cloudflare';
import { TypesenseCollections } from '@/typesense';
import { NonRetryableError } from 'cloudflare:workflows';
import { and, eq } from 'drizzle-orm';
import { AdvertFilePurpose, AdvertApprovalStatus } from '@/types/enums.d';

type Params = {
    id: string;
};

export class GemAdvertSyncWorkflow extends WorkflowEntrypoint<AppEnv, Params> {
    async run(
        { payload }: WorkflowEvent<Params>,
        step: WorkflowStep
    ): Promise<void> {
        try {
            await initialSetup(this.env);
            const { drizzleDB, dbTables, typesenseClient } = this.env;
            const log = Sentry.logger;

            log.info('starting workflow', {
                gemAdvertId: payload.id,
                workflow: 'GemAdvertSyncWorkflow'
            });

            await step.do('emplace to typesense', async () => {
                const gemAdvert =
                    await drizzleDB.query.gemAdvertTable.findFirst({
                        where: (gemAdvert, { eq, and }) =>
                            and(
                                eq(gemAdvert.id, payload.id),
                                eq(
                                    gemAdvert.status,
                                    AdvertApprovalStatus.APPROVED
                                )
                            )
                    });

                if (!gemAdvert) {
                    await typesenseClient.DELETE(
                        '/collections/{collectionName}/documents/{documentId}',
                        {
                            params: {
                                path: {
                                    collectionName:
                                        TypesenseCollections.GEM_ADVERTS,
                                    documentId: payload.id
                                }
                            }
                        }
                    );
                    return;
                }

                const thumbnailImageRes =
                    await drizzleDB.query.gemAdvertFileTable.findFirst({
                        where: and(
                            eq(
                                dbTables.gemAdvertFileTable.gemAdvertId,
                                gemAdvert.id
                            ),
                            eq(
                                dbTables.gemAdvertFileTable.purpose,
                                AdvertFilePurpose.ADVERT_IMAGE
                            )
                        ),
                        orderBy: (t, { desc }) => desc(t.createdAt)
                    });

                const tsRes = await typesenseClient.POST(
                    '/collections/{collectionName}/documents',
                    {
                        params: {
                            path: {
                                collectionName: TypesenseCollections.GEM_ADVERTS
                            },
                            query: {
                                action: 'emplace'
                            }
                        },
                        body: {
                            id: payload.id,
                            storeId: gemAdvert.storeId,
                            title: gemAdvert.title,
                            description: gemAdvert.description,
                            price: gemAdvert.price,
                            thumbnailImageFileId:
                                thumbnailImageRes?.fileId || ''
                        }
                    }
                );

                if (tsRes.error) {
                    throw new Error(tsRes.error.message);
                }
            });
        } catch (e) {
            Sentry.captureException(e);
            return;
        }
    }
}
