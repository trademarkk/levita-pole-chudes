# Supabase + Vercel setup

This project now runs on Prisma + Supabase PostgreSQL.

## 1. Create Supabase database

1. Create a project in Supabase.
2. Open `Project Settings -> Database -> Connection string -> ORMs -> Prisma`.
3. Copy the pooled Prisma URL into `DATABASE_URL`.
4. Copy the Prisma migration/schema URL into `DIRECT_URL`.

Keep these URLs secret. Do not commit real values to git.

## 2. Prisma datasource

This project uses PostgreSQL:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

In practice, use the exact working URLs from Supabase. Depending on region/network behavior, the pooler host may be the working option for both runtime and schema operations.

## 3. Configure local environment

Create `.env` from `.env.example` and set:

```env
DATABASE_URL="..."
DIRECT_URL="..."
SESSION_SECRET="..."
```

Then run:

```bash
npm install
npx prisma generate
npm run db:deploy
```

Use `npx prisma studio` if you want to inspect the Supabase-backed data locally.

## 4. Configure Vercel

1. Import the repository into Vercel.
2. Add environment variables in `Project Settings -> Environment Variables`:
   - `DATABASE_URL`
   - `DIRECT_URL`
3. Add the session secret too:
   - `SESSION_SECRET`
4. Build command for production deploys:

```bash
npm run db:deploy && npm run build
```

`SESSION_SECRET` must be a long random string. Changing it signs users out, which is expected.

## 5. Notes

- Use Prisma Migrate as the primary workflow: create migrations locally, deploy them with `npm run db:deploy`.
- SQLite data is not automatically copied to Supabase.
- If one Supabase region/endpoint fails but another works, prefer the working region/host instead of forcing the broken one.
