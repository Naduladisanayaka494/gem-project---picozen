import {
    getAdminTestToken,
    getSellerTestToken,
    getTestToken
} from './clerk-tokens';
import dotenv from 'dotenv';
import { Command } from 'commander';
import { getClient, printOrThrow, ROOT_URL } from './util';

dotenv.config();

const program = new Command();

program
    .name('GemXE SDK ADMIN Test Rig')
    .description('Test Rig to test GemXE Admin API')
    .version('1.0.0');

program.command('change-store-permissions').action(async (str, options) => {
    const token = await getAdminTestToken();
    const client = getClient(token);

    const res = await client.PUT('/admin/stores/{storeId}/permissions', {
        params: {
            path: {
                storeId: '25160b3b-d2f0-4992-8ff7-a44da8035316'
            }
        },
        body: {
            postAdvertisementsEnabled: false,
            publicContactInfoEnabled: true,
            offersEnabled: false
        }
    });

    printOrThrow(res);
});

program.command('approve-advert').action(async (str, options) => {
    const adminToken = await getAdminTestToken();
    const adminClient = getClient(adminToken);

    const sellerToken = await getSellerTestToken();
    const sellerClient = getClient(sellerToken);

    const advertsRes = await sellerClient.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems'
            }
        }
    });

    printOrThrow(advertsRes);

    const pendingAdvert = advertsRes.data.data.adverts.find(
        (a) => a.status === 'PENDING'
    );

    if (!pendingAdvert) {
        throw new Error('no pending advert found');
    }

    const approveRes = await adminClient.PUT(
        '/admin/gem-adverts/{advertId}/finalize',
        {
            params: {
                path: {
                    advertId: pendingAdvert.id
                }
            },
            body: {
                approve: true
            }
        }
    );

    printOrThrow(approveRes);
});

program.command('approve-all-ads').action(async (str, options) => {
    const adminToken = await getAdminTestToken();
    const adminClient = getClient(adminToken);

    const sellerToken = await getSellerTestToken();
    const sellerClient = getClient(sellerToken);

    const advertIds: string[] = [];

    let hasMoreAdverts = true;
    let page = 1;
    do {
        const advertsRes = await sellerClient.GET('/store/adverts', {
            params: {
                query: {
                    page: page++,
                    category: 'gems',
                    pendingOnly: true
                }
            }
        });
        printOrThrow(advertsRes);
        advertIds.push(...advertsRes.data.data.adverts.map((a) => a.id));
        hasMoreAdverts = advertsRes.data.data.pagination.hasMore;
    } while (hasMoreAdverts);

    console.log('Adverts to approve: ', advertIds.length);

    for (const advertId of advertIds) {
        const approveRes = await adminClient.PUT(
            '/admin/gem-adverts/{advertId}/finalize',
            {
                params: {
                    path: {
                        advertId: advertId
                    }
                },
                body: {
                    approve: true
                }
            }
        );

        printOrThrow(approveRes);
    }
});

program.command('deny-advert').action(async (str, options) => {
    const adminToken = await getAdminTestToken();
    const adminClient = getClient(adminToken);

    const sellerToken = await getSellerTestToken();
    const sellerClient = getClient(sellerToken);

    const advertsRes = await sellerClient.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems'
            }
        }
    });

    printOrThrow(advertsRes);

    const pendingAdvert = advertsRes.data.data.adverts.find(
        (a) => a.status === 'PENDING'
    );

    if (!pendingAdvert) {
        throw new Error('no pending advert found');
    }

    const denyRes = await adminClient.PUT(
        '/admin/gem-adverts/{advertId}/finalize',
        {
            params: {
                path: {
                    advertId: pendingAdvert.id
                }
            },
            body: {
                approve: false,
                reason: 'Advert does not meet quality standards'
            }
        }
    );

    printOrThrow(denyRes);
});

program.parse();
