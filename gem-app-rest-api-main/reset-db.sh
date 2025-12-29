 rm -rf .wrangler &&
 rm -rf migrations &&
 npm run drizzle:generate &&
 wrangler d1 migrations apply gemxe-db