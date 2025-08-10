# Planeja Escola - Starter Skeleton

Estrutura inicial do projeto Planeja Escola (Next.js fullstack + Prisma + PostgreSQL + Tailwind + JWT).

## Como usar (local)
1. Copie `.env.example` para `.env` e ajuste `DATABASE_URL` e `JWT_SECRET`.
2. Instale dependências:
   ```bash
   pnpm install
   ```
3. Prisma:
   ```bash
   pnpm prisma:generate
   pnpm prisma:migrate
   pnpm prisma:seed
   ```
4. Rode em desenvolvimento:
   ```bash
   pnpm dev
   ```

## Scripts
- pnpm dev
- pnpm build
- pnpm start
- pnpm prisma:generate
- pnpm prisma:migrate
- pnpm prisma:seed
- pnpm test
- pnpm format
- pnpm lint

## Deploy
- DB: Supabase (PostgreSQL). Rodar `prisma migrate deploy` no pipeline.
- Frontend/API: Vercel. Configure as variáveis no projeto.

## Arquivos importantes
- `prisma/schema.prisma` - modelo do banco
- `prisma/seed.ts` - dados iniciais
- `src/app` - App Router (páginas e APIs)
- `src/app/api` - rotas API (route.ts)
- `src/lib/prisma.ts` - cliente Prisma singleton
- `src/lib/auth.ts` - helpers JWT simples

Notas: endpoints seguem `{ success, data?, error? }`. Password hashing e validações avançadas serão evoluídas.

