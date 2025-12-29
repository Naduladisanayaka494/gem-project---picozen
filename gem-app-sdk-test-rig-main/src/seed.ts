import * as console from 'node:console';
import fs from 'node:fs';
import {
    getSellerTestToken,
    getAdminTestToken,
    getTestToken
} from './clerk-tokens';
import dotenv from 'dotenv';
import { Command } from 'commander';
import { createClerkClient } from '@clerk/backend';
import process from 'node:process';
import axios from 'axios';
import { downloadImage, getClient, printOrThrow, ROOT_URL } from './util';
import { uploadImage } from './util';
import { faker } from '@faker-js/faker';
import GoogleImages from 'google-images';
import { first, chunk } from 'underscore';

dotenv.config();

const program = new Command();

program
    .name('GemXE SDK Test Rig Seeder')
    .description('Test Rig to test GemXE API')
    .version('1.0.0');

program.command('seed-offers').action(async (str, options) => {
    // Get seller token to fetch adverts
    const sellerToken = await getSellerTestToken();
    const sellerClient = getClient(sellerToken);

    // Get user token (not seller) for creating offers
    const userToken = await getTestToken();
    const userClient = getClient(userToken);

    console.log('Fetching non-pending adverts...');

    // Get store adverts (non-pending only)
    const advertsRes = await sellerClient.GET('/store/adverts', {
        params: {
            query: {
                page: 1,
                category: 'gems',
                pendingOnly: false // Get non-pending adverts
            }
        }
    });

    printOrThrow(advertsRes);

    const adverts = advertsRes.data.data.adverts;
    const availableAdverts = adverts.filter(
        (advert) => advert.status === 'APPROVED'
    );

    console.log(`Found ${availableAdverts.length} approved adverts`);

    if (availableAdverts.length === 0) {
        console.log('No approved adverts available for creating offers');
        return;
    }

    // Create offers for up to 5 adverts (or all available if fewer than 5)
    const advertsToUse = availableAdverts.slice(
        0,
        Math.min(5, availableAdverts.length)
    );

    console.log(`Creating offers for ${advertsToUse.length} adverts...`);

    for (const advert of advertsToUse) {
        try {
            console.log(
                `Creating offer for advert: ${advert.title} (ID: ${advert.id})`
            );

            // Generate random offer data
            const offerPrice = faker.number.float({
                min: advert.price * 0.7, // 70% of original price
                max: advert.price * 0.95 // 95% of original price
            });

            console.log(`Offer details:
  - Advert: ${advert.title}
  - Original Price: ${advert.price}
  - Offer Price: ${offerPrice.toFixed(2)}
  - Status: ${advert.status}
`);

            // Create the offer using the gem offer endpoint
            const offerRes = await userClient.POST(
                '/gem-adverts/{advertId}/offer',
                {
                    params: {
                        path: {
                            advertId: advert.id
                        }
                    },
                    body: {
                        price: offerPrice
                    }
                }
            );

            printOrThrow(offerRes);
            console.log(
                `✅ Successfully created offer for advert: ${advert.title}`
            );
        } catch (error) {
            console.error(
                `Failed to create offer for advert ${advert.id}:`,
                error
            );
        }
    }

    console.log(`Successfully processed ${advertsToUse.length} offers`);
});

program
    .command('seed-adverts')
    .argument('<query>', 'query to search for images')
    .action(async (str, options) => {
        let query = str || 'gemstone red';

        console.log('Query:', query);

        const token = await getSellerTestToken();
        const client = getClient(token);

        const imageClient = new GoogleImages(
            '4383c2254afe14e2c',
            process.env.GOOGLE_CUSTOM_SEARCH_KEY || ''
        );

        console.log('KEY', process.env.GOOGLE_CUSTOM_SEARCH_KEY);

        const images = first(
            await imageClient.search(query, {
                safe: 'high'
            }),
            10
        ).filter(
            (i) =>
                i.type === 'image/jpeg' ||
                i.type === 'image/png' ||
                i.type === 'image/jpg' ||
                i.type === 'image/webp'
        );

        const imageIds: string[] = [];

        for (const image of images) {
            const imgData = await downloadImage(image.url);
            const res = await axios.post(`${ROOT_URL}/storage/files`, imgData, {
                headers: {
                    'content-type': image.type,
                    Authorization: `Bearer ${token}`
                }
            });

            imageIds.push(res.data.data.id);
        }

        const imageIdChunks = chunk(imageIds, 2);

        const certFileId = await uploadImage(
            './assets/create-advert/cert.pdf',
            'application/pdf',
            'Cert 123',
            token
        );

        let certsAdded = 0;
        for (const imageChunk of imageIdChunks) {
            const createAdvertRes = await client.POST('/gem-adverts', {
                body: {
                    title: faker.book.title(),
                    description:
                        'This is a test gem advert description. ' +
                        faker.lorem.word(10),
                    price: faker.number.float({
                        min: 65000,
                        max: 10_000_000
                    }),
                    thumbnails: imageChunk.map((i) => ({
                        fileId: i
                    })),
                    certifications:
                        certsAdded++ < 3
                            ? [
                                  {
                                      fileId: certFileId
                                  }
                              ]
                            : []
                }
            });
            printOrThrow(createAdvertRes);
        }
    });

program.command('approve').action(async (str, options) => {
    const token = await getSellerTestToken();
    const client = getClient(token);
});

program.parse();
