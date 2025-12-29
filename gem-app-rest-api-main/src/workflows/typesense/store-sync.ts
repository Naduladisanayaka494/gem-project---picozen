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
import { StoreFilePurpose } from '@/types/enums.d';

type Params = {
    id: string;
};

export class StoreSyncWorkflow extends WorkflowEntrypoint<AppEnv, Params> {
    async run(
        { payload }: WorkflowEvent<Params>,
        step: WorkflowStep
    ): Promise<void> {
        try {
            await initialSetup(this.env);
            const { drizzleDB, dbTables, typesenseClient } = this.env;
            const log = Sentry.logger;

            log.info('starting workflow', {
                storeId: payload.id,
                workflow: 'StoreSyncWorkflow'
            });

            await step.do('emplace to typesense', async () => {
                const store = await drizzleDB.query.storeTable.findFirst({
                    where: (store, { eq }) => eq(store.id, payload.id)
                });

                if (!store) {
                    throw new NonRetryableError('store not found');
                }

                const logoImageRes =
                    await drizzleDB.query.storeFileTable.findFirst({
                        where: and(
                            eq(dbTables.storeFileTable.storeId, store.id),
                            eq(
                                dbTables.storeFileTable.purpose,
                                StoreFilePurpose.LOGO
                            )
                        ),
                        orderBy: (t, { desc }) => desc(t.createdAt)
                    });

                const bannerImageRes =
                    await drizzleDB.query.storeFileTable.findFirst({
                        where: and(
                            eq(dbTables.storeFileTable.storeId, store.id),
                            eq(
                                dbTables.storeFileTable.purpose,
                                StoreFilePurpose.BANNER
                            )
                        ),
                        orderBy: (t, { desc }) => desc(t.createdAt)
                    });

                const tsRes = await typesenseClient.POST(
                    '/collections/{collectionName}/documents',
                    {
                        params: {
                            path: {
                                collectionName: TypesenseCollections.STORES
                            },
                            query: {
                                action: 'emplace'
                            }
                        },
                        body: {
                            id: payload.id,
                            title: store.title,
                            description: store.description,
                            country: store.country,
                            logoImageFileId: logoImageRes?.fileId || '',
                            bannerImageFileId: bannerImageRes?.fileId || '',
                            listedItemsCount: 1 //TODO get from DB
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
