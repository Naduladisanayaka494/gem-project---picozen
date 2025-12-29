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

export class JewelleryAdvertSyncWorkflow extends WorkflowEntrypoint<
    AppEnv,
    Params
> {
    async run(
        { payload }: WorkflowEvent<Params>,
        step: WorkflowStep
    ): Promise<void> {
        try {
            await initialSetup(this.env);
            const { drizzleDB, dbTables, typesenseClient } = this.env;
            const log = Sentry.logger;

            log.info('starting workflow', {
                jewelleryAdvertId: payload.id,
                workflow: 'JewelleryAdvertSyncWorkflow'
            });

            await step.do('emplace to typesense', async () => {
                const jewelleryAdvert =
                    await drizzleDB.query.jewelleryAdvertTable.findFirst({
                        where: (jewelleryAdvert, { eq, and }) =>
                            and(
                                eq(jewelleryAdvert.id, payload.id),
                                eq(
                                    jewelleryAdvert.status,
                                    AdvertApprovalStatus.APPROVED
                                )
                            )
                    });

                if (!jewelleryAdvert) {
                    await typesenseClient.DELETE(
                        '/collections/{collectionName}/documents/{documentId}',
                        {
                            params: {
                                path: {
                                    collectionName:
                                        TypesenseCollections.JEWELLERY_ADVERTS,
                                    documentId: payload.id
                                }
                            }
                        }
                    );
                    return;
                }

                const thumbnailImageRes =
                    await drizzleDB.query.jewelleryAdvertFileTable.findFirst({
                        where: and(
                            eq(
                                dbTables.jewelleryAdvertFileTable
                                    .jewelleryAdvertId,
                                jewelleryAdvert.id
                            ),
                            eq(
                                dbTables.jewelleryAdvertFileTable.purpose,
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
                                collectionName:
                                    TypesenseCollections.JEWELLERY_ADVERTS
                            },
                            query: {
                                action: 'emplace'
                            }
                        },
                        body: {
                            id: payload.id,
                            storeId: jewelleryAdvert.storeId,
                            title: jewelleryAdvert.title,
                            description: jewelleryAdvert.description,
                            price: jewelleryAdvert.price,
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
