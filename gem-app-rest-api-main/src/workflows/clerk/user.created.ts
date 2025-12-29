import {
    WorkflowEntrypoint,
    WorkflowEvent,
    WorkflowStep
} from 'cloudflare:workers';
import { UserJSON as ClerkUserJSON } from '@clerk/backend';
import { initialSetup } from '@/util';
import * as Sentry from '@sentry/cloudflare';
import { UserRole } from '@/types/enums.d';

type Params = {
    clerkUser: ClerkUserJSON;
};

export default class ClerkUserCreatedWorkflow extends WorkflowEntrypoint<
    AppEnv,
    Params
> {
    async run(
        { payload }: WorkflowEvent<Params>,
        step: WorkflowStep
    ): Promise<void> {
        await initialSetup(this.env);
        const { dbTables } = this.env;

        try {
            const { drizzleDB } = this.env;
            const log = Sentry.logger;

            const user = payload.clerkUser;

            log.info('starting workflow', {
                clerkId: user.id,
                workflow: 'ClerkUserCreatedWorkflow'
            });

            // this is okay (as string), we collect name at signup and its mandatory.
            const fullName = user.first_name + ' ' + user.last_name;

            // this is okay (as string), since account is set to require a validated email at sign up.
            const primaryEmail = user.email_addresses.find(
                (e) => e.id === user.primary_email_address_id
            );

            if (!primaryEmail) {
                throw new Error(
                    `unreachable state. clerk user primary email not found`
                );
            }

            log.debug('extracted the primary email address');

            await step.do('ensure db sync', async () => {
                const roleStr = user.public_metadata.role;
                let userRole = UserRole.USER;

                if (roleStr === 'admin') {
                    userRole = UserRole.ADMIN;
                }

                return drizzleDB
                    .insert(dbTables.userTable)
                    .values({
                        id: user.id,
                        name: fullName,
                        email: primaryEmail.email_address,
                        role: userRole
                    })
                    .returning();
            });

            log.debug('successfully inserted user to db');
            log.info('finished successfully');
        } catch (e) {
            Sentry.captureException(e);
            return;
        }
    }
}
