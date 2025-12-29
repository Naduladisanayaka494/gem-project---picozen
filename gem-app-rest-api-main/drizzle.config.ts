import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    out: './migrations',
    schema: './src/db/schema/tables',
    dialect: 'sqlite',
    dbCredentials: {
        url: process.env.DATABASE_URL!
    }
});
