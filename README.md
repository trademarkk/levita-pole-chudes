# levita-pole-chudes-2

Next.js + Prisma game project using Supabase PostgreSQL.

## Current database workflow

This project is configured to use Supabase via Prisma.

1. Put working Supabase URLs into `.env`
2. Generate Prisma client
3. Push schema
4. Run the app

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Environment variables

```env
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@[POOLER-HOST]:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@[POOLER-HOST]:5432/postgres"
```

Use the exact working values from Supabase. In this project, a working pooler host/region matters more than assuming every generated host will be reachable.

## Notes

- `prisma/schema.prisma` is the source of truth for the database structure.
- Use Prisma (`prisma generate` + `prisma db push`) as the default database workflow.
- Legacy bootstrap files may still exist in `prisma/`, but they are not part of the active setup.
