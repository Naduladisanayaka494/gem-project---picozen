import FullPageContainer from '@/components/containers/FullPageContainer';
import CenteredContainer from '@/components/containers/CenteredContainer';
import { currentUser, auth, clerkClient } from '@clerk/nextjs/server';
import { Suspense } from 'react';
import SigningInCard from '@/components/ui/SigningInCard';
import AppRedirectCard from '@/components/ui/AppRedirectCard';
import { useSearchParams } from 'next/navigation';

async function getLoginURL(
    sessionId: string | string[] | null
): Promise<string> {
    // const user = await currentUser();
    const _auth = await auth();

    if (!_auth.userId) {
        throw new Error('User not found');
    }

    if (!sessionId) {
        throw new Error('Session ID not found');
    }

    if (Array.isArray(sessionId)) {
        sessionId = sessionId[0];
    }

    const cc = await clerkClient();
    const loginToken = await cc.signInTokens.createSignInToken({
        userId: _auth.userId,
        expiresInSeconds: 60 * 10 //10 minutes
    });

    // await new Promise((r) => setTimeout(r, 2000)); // waits 1  second

    const retURL = new URL('exp://localhost:8081/--/');

    retURL.searchParams.set('action', 'token-login');
    retURL.searchParams.set('token', loginToken.token);
    retURL.searchParams.set('sessionId', sessionId);

    // return 'exp://localhost:8081/--/?token=' + loginToken.token;
    return retURL.toString();
}

export default async function AppAuth({
    searchParams
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const sessionId = (await searchParams).sessionId || null;
    const loginURL = getLoginURL(sessionId);

    return (
        <FullPageContainer className={'flex flex-col'}>
            <CenteredContainer className={'grow flex flex-col'}>
                <Suspense fallback={<SigningInCard />}>
                    <AppRedirectCard loginURL={loginURL} />
                </Suspense>
            </CenteredContainer>
        </FullPageContainer>
    );
}
