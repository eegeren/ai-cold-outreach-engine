# SignalStack

SignalStack is a production-style MVP for AI-assisted cold outreach built with Next.js App Router, TypeScript, Tailwind, shadcn-style components, Prisma, PostgreSQL, and NextAuth.

## Implemented

- Landing page with product sections, pricing, FAQ, and CTA
- Credentials auth with registration, login, protected dashboard routes, and seeded demo user
- Dashboard shell with overview metrics and recent activity
- Leads CRUD with manual entry, detail pages, and CSV import
- Campaign creation, editing, previewing, and sending
- AI email generation service with OpenAI support and automatic mock fallback
- Email sending abstraction with Resend support and automatic mock fallback
- Analytics page with performance chart and optimization suggestions
- Settings page for company identity, sender profile, provider keys, and forced mock mode
- Prisma schema plus seed data for a realistic demo workspace

## Mock Mode

Mock mode is active automatically when provider credentials are missing.

- AI generation uses a deterministic local template when `OPENAI_API_KEY` is not configured and no per-user OpenAI key is saved in settings.
- Email sending uses a mock sender when `RESEND_API_KEY` is not configured and no per-user Resend key is saved in settings.
- Users can force mock mode in Settings even if provider keys exist.

## Required Environment Variables

Required:

- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`

Optional:

- `OPENAI_API_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in values:

```powershell
Copy-Item .env.example .env
```

3. Generate the Prisma client:

```bash
npm run db:generate
```

4. Push the schema to PostgreSQL:

```bash
npm run db:push
```

5. Seed the demo workspace:

```bash
npm run db:seed
```

6. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Demo Account

- Email: `founder@signalstack.ai`
- Password: `demo12345`

## Exact Commands

```powershell
npm install
Copy-Item .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```
