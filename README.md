# Joyfashion v5 — Core (PostgreSQL, migrations included)

This package contains the core Joyfashion project prepared for PostgreSQL with Prisma migrations included.
Run locally with:
1. npm install
2. Fill .env with DATABASE_URL and other secrets (see .env.example)
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run dev

For deploy (Vercel): use npx prisma migrate deploy and configure environment variables in Vercel dashboard.
