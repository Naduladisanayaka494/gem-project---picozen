import { createClerkClient } from '@clerk/backend';
import * as process from 'node:process';

export async function getTestToken() {
    const client = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY as string
    });

    const users = await client.users.getUserList({
        limit: 50
    });

    const user = users.data.find(
        (user) => user.publicMetadata.test === true && !user.publicMetadata.role
    );

    if (!user) {
        throw new Error('a test user not found');
    }

    const session = await client.sessions.createSession({
        userId: user.id
    });

    const token = await client.sessions.getToken(session.id);
    return token.jwt;
}

export async function getSellerTestToken() {
    const client = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY as string
    });

    const users = await client.users.getUserList({
        limit: 50
    });

    const user = users.data.find(
        (user) =>
            user.publicMetadata.test === true &&
            user.publicMetadata.seller === true &&
            !user.publicMetadata.role
    );

    if (!user) {
        throw new Error('a test user not found');
    }

    const session = await client.sessions.createSession({
        userId: user.id
    });

    const token = await client.sessions.getToken(session.id);
    return token.jwt;
}

export async function getAdminTestToken() {
    const client = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY as string
    });

    const users = await client.users.getUserList({
        limit: 50
    });

    const user = users.data.find(
        (user) =>
            user.publicMetadata.test === true &&
            user.publicMetadata.role === 'ADMIN'
    );

    if (!user) {
        throw new Error('a test admin not found');
    }

    const session = await client.sessions.createSession({
        userId: user.id
    });

    const token = await client.sessions.getToken(session.id);
    return token.jwt;
}

export async function getSuperAdminTestToken() {
    const client = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY as string
    });

    const users = await client.users.getUserList({
        limit: 50
    });

    const user = users.data.find(
        (user) =>
            user.publicMetadata.test === true &&
            user.publicMetadata.role === 'SUPER_ADMIN'
    );

    if (!user) {
        throw new Error('a super admin not found');
    }

    const session = await client.sessions.createSession({
        userId: user.id
    });

    const token = await client.sessions.getToken(session.id);
    return token.jwt;
}
