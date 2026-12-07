# AI Docs Assistant

An AI assistant that answers questions about a company's internal documents and shows the source for every answer.

Live demo: https://ai-docs-assistant-six.vercel.app Status: work in progress. Step 1 of 6 is done: authentication, database and deployment.

## What it will do

Employees ask questions in plain language, for example "How many vacation days do new employees get?". The assistant finds the relevant parts of the company's documents and answers with links to the exact sources. If the documents don't contain the answer, it says so instead of guessing.

This approach is called RAG (retrieval-augmented generation).

## Tech stack

 - Next.js 16 (App Router) and TypeScript
 - PostgreSQL on Neon with the pgvector extension
 - Drizzle ORM and SQL migrations
 - Better Auth for email and password sign-in
 - Tailwind CSS
 - Deployed on Vercel

## Roadmap

- [x] Project skeleton, database, authentication, deployment
- [ ] Document upload, chunking and embeddings
- [ ] Streaming chat with cited sources
- [ ] Hybrid search (vector + full-text) and reranking
- [ ] User roles and per-document access control
- [ ] Embeddable website widget and Telegram bot

## Run locally

Requirements: Node.js 22 and a PostgreSQL database with pgvector (for example, a free Neon project).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values:

   ```bash
   cp .env.example .env.local
   ```

   Generate `BETTER_AUTH_SECRET` with `openssl rand -base64 32`.

3. Start the dev server and open http://localhost:3000:

   ```bash
   npm run dev
   ```

## Health check

`GET /api/health` returns the database status and the installed pgvector version.

