import { getSuperAdminTestToken } from './clerk-tokens';
import dotenv from 'dotenv';
import { Command } from 'commander';
import { getClient, printOrThrow, ROOT_URL } from './util';
import axios from 'axios';

const BASE_URL = 'https://gem-app-rest-api.gem-app.workers.dev';

dotenv.config();

const program = new Command();

program
    .name('GemXE SDK ADMIN Test Rig')
    .description('Test Rig to test GemXE Admin API')
    .version('1.0.0');

program.command('create-ts-schemas').action(async (str, options) => {
    const token = await getSuperAdminTestToken();

    console.log('Token', token);

    const res = await axios.post(
        `${BASE_URL}/utilities/__create_typesense_schemas`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (res.status === 200) {
        console.log('Success!');
    } else {
        console.log(res.status, res.data);
    }
});

program.parse();
