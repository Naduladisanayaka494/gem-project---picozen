import { NextRequest } from 'next/server';
import { auth, currentUser, clerkClient } from '@clerk/nextjs/server';

export async function GET(request: Request) {
    // For example, fetch data from your DB here

    const user = await currentUser();

    if (!user) {
        return new Response(
            JSON.stringify({
                message: 'User not found'
            }),
            {
                status: 404,
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }

    const cc = await clerkClient();

    const loginToken = {
        token: 'test-token'
    };

    await new Promise((r) => setTimeout(r, 2000)); // waits 1 second
    return new Response(
        JSON.stringify({
            data: {
                token: loginToken.token
            }
        }),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        }
    );
}
