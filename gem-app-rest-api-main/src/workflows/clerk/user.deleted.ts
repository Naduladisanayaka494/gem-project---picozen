import {
    WorkflowEntrypoint,
    WorkflowEvent,
    WorkflowStep
} from 'cloudflare:workers';
import { DeletedObjectJSON } from '@clerk/backend';
import { eq } from 'drizzle-orm';
import { initialSetup } from '@/util';

type Params = {
    deletedObject: DeletedObjectJSON;
};

export default class ClerkUserDeletedWorkflow extends WorkflowEntrypoint<
    AppEnv,
    Params
> {
    async run(
        { payload }: WorkflowEvent<Params>,
        step: WorkflowStep
    ): Promise<void> {
        await initialSetup(this.env);
        const { log } = this.env;

        try {
            const { drizzleDB, dbTables } = this.env;

            const deletedObject = payload.deletedObject;

            if (!deletedObject.id) {
                throw new Error(
                    'deleted user id not available on object. on user.deleted'
                );
            }

            log.withContext({
                clerkId: deletedObject.id,
                workflow: 'ClerkUserDeletedWorkflow'
            });
            log.info('starting workflow');

            const dbUser = await drizzleDB.query.userTable.findFirst({
                where: eq(dbTables.userTable.id, deletedObject.id)
            });

            if (!dbUser) {
                throw new Error(`unreachable state. DB user not found`);
            }

            log.debug('found db user');

            await step.do('delete db user', async () => {
                return await drizzleDB
                    .delete(dbTables.userTable)
                    .where(eq(dbTables.userTable.id, dbUser.id))
                    .returning();
            });

            log.debug('deleted db user');

            await step.do('send email', async () => {
                //TODO implement
            });

            log.info('finished successfully');
        } catch (e) {
            log.withError(e).error('finished with errors');
            return;
        }
    }
}
