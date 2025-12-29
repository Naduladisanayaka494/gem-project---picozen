import * as console from 'node:console';
import fs from 'node:fs';
import { getSellerTestToken, getAdminTestToken } from './clerk-tokens';
import dotenv from 'dotenv';
import { Command } from 'commander';
import { createClerkClient } from '@clerk/backend';
import process from 'node:process';
import axios from 'axios';
import { getClient, printOrThrow, ROOT_URL } from './util';
import { uploadImage } from './util';

dotenv.config();

const program = new Command();

program
    .name('GemXE SDK Test Rig')
    .description('Test Rig to test GemXE API')
    .version('1.0.0');

program.command('create-store').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const logoFileId = await uploadImage(
        './assets/create-store/logo.jpg',
        'image/jpeg',
        'store-logo',
        token
    );

    const bannerFileId = await uploadImage(
        './assets/create-store/banner.jpg',
        'image/jpeg',
        'store-banner',
        token
    );

    const res = await client.POST('/store', {
        body: {
            title: 'Neo Store',
            description: 'This is a test store that sells nothing',
            phone: '0717928400',
            country: 'LK',
            logoFileId: logoFileId,
            bannerFileId: bannerFileId
        }
    });

    printOrThrow(res);
});

program.command('get-store').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const res = await client.GET('/store'); // same as get my store

    printOrThrow(res);
});

program.command('get-my-store').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const res = await client.GET('/store', {});

    printOrThrow(res);
});

program.command('update-store').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const res = await client.PUT('/store', {
        body: {
            title: 'Updated Title',
            description:
                'This is an updated store description that sells nothing.'
        }
    });

    printOrThrow(res);
});

program.command('add-store-review').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);
});

program.command('reset-users').action(async (str, options) => {
    const client = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY as string
    });

    const users = await client.users.getUserList({
        limit: 50
    });

    const user = users.data.filter((user) => user.publicMetadata.test === true);

    if (user.length === 0) {
        console.warn('no test users found');
    } else {
        for (const u of user) {
            await client.users.deleteUser(u.id);
        }
    }

    const pass = 'areallysimplepassword';

    await client.users.createUser({
        firstName: 'Normal',
        lastName: 'User',
        emailAddress: ['user@gemxe.com'],
        password: pass,
        publicMetadata: {
            test: true
        }
    });

    await client.users.createUser({
        firstName: 'Seller',
        lastName: 'User',
        emailAddress: ['seller@gemxe.com'],
        password: pass,
        publicMetadata: {
            test: true,
            seller: true
        }
    });

    await client.users.createUser({
        firstName: 'Admin',
        lastName: 'User',
        emailAddress: ['admin@gemxe.com'],
        password: pass,
        publicMetadata: {
            test: true,
            role: 'ADMIN'
        }
    });
});

program.command('create-gem-advert').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const thumbFileId = await uploadImage(
        './assets/create-advert/thumb.jpg',
        'image/jpeg',
        'ad-image',
        token
    );

    const certFileId = await uploadImage(
        './assets/create-advert/cert.pdf',
        'application/pdf',
        'Cert 123',
        token
    );

    const createAdvertRes = await client.POST('/gem-adverts', {
        body: {
            title: 'Sapphire Gem Uncut',
            description:
                'This is a test gem advert description. lorem ipsum test lorem',
            price: 123000,
            thumbnails: [
                {
                    fileId: thumbFileId
                }
            ],
            certifications: [
                {
                    fileId: certFileId
                }
            ]
        }
    });

    printOrThrow(createAdvertRes);
});

program.command('get-my-gem-adverts').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const createAdvertRes = await client.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems'
            }
        }
    });

    printOrThrow(createAdvertRes);
});

program.command('get-advert-as-owner').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    const advertsRes = await client.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems'
            }
        }
    });

    printOrThrow(advertsRes);

    const advertRes = await client.GET('/gem-adverts/{id}', {
        params: {
            path: {
                id: advertsRes.data.data.adverts[0].id
            }
        }
    });

    printOrThrow(advertRes);
});

program.command('get-advert-as-viewer').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);
    const viewClient = getClient('');

    const advertsRes = await client.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems'
            }
        }
    });

    printOrThrow(advertsRes);

    const advertRes = await viewClient.GET('/gem-adverts/{id}', {
        params: {
            path: {
                id: advertsRes.data.data.adverts[0].id
            }
        }
    });

    printOrThrow(advertRes);
});

program.command('delete-advert').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);

    // First, get the adverts to find one to delete
    const advertsRes = await client.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems'
            }
        }
    });

    printOrThrow(advertsRes);

    // Check if there are any adverts to delete
    if (
        !advertsRes.data.data.adverts ||
        advertsRes.data.data.adverts.length === 0
    ) {
        throw new Error('No adverts found to delete');
    }

    // Get the first advert to delete
    const advertToDelete = advertsRes.data.data.adverts[0];
    console.log(
        `Deleting advert: ${advertToDelete.title} (ID: ${advertToDelete.id})`
    );

    // Delete the advert
    const deleteRes = await client.DELETE('/gem-adverts/{id}', {
        params: {
            path: {
                id: advertToDelete.id
            }
        }
    });

    printOrThrow(deleteRes);
});

program.parse();
