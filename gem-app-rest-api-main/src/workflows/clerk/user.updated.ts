import {
    WorkflowEntrypoint,
    WorkflowEvent,
    WorkflowStep
} from 'cloudflare:workers';
import { UserJSON as ClerkUserJSON } from '@clerk/backend';
import { eq } from 'drizzle-orm';
import { initialSetup } from '@/util';
import { UserRole } from '@/types/enums.d';

type Params = {
    clerkUser: ClerkUserJSON;
};

export default class ClerkUserUpdatedWorkflow extends WorkflowEntrypoint<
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

            const user = payload.clerkUser;

            log.withContext({
                clerkId: user.id,
                workflow: 'ClerkUserUpdatedWorkflow'
            });
            log.info('starting workflow');

            // this is okay (as string), we collect name at signup and its mandatory.
            const fullName = user.first_name + ' ' + user.last_name;

            // this is okay (as string), since account is set to require a validated email at sign up.
            const primaryEmail = user.email_addresses.find(
                (e) => e.id === user.primary_email_address_id
            );

            if (!primaryEmail) {
                throw new Error(
                    `unreachable state. clerk user primary email not found on user.updated`
                );
            }

            log.debug('extracted the primary email address');

            const dbUser = await drizzleDB.query.userTable.findFirst({
                where: eq(dbTables.userTable.id, user.id)
            });

            if (!dbUser) {
                throw new Error(`unreachable state. DB user not found on`);
            }

            log.debug('found db user');

            await step.do('update db user', async () => {
                const roleStr = user.public_metadata.role;
                let userRole = UserRole.USER;

                if (roleStr === 'ADMIN') {
                    userRole = UserRole.ADMIN;
                }

                const updatedRes = await drizzleDB
                    .update(dbTables.userTable)
                    .set({
                        email: primaryEmail.email_address,
                        name: fullName,
                        role: userRole
                    })
                    .where(eq(dbTables.userTable.id, user.id))
                    .returning();
                if (updatedRes) {
                    return updatedRes;
                } else {
                    throw new Error(
                        'unreachable state. db user not found on user.updated while updating'
                    );
                }
            });

            log.debug('updated db user');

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
