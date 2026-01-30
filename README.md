# SynSupport

Synthetic Customer Support Data Platform.

## Setup

1. Copy `.env.example` to `.env.local`
2. `npm install`
3. `npm run dev`

## Architecture

- **Frontend**: Next.js 14 (App Router), Tailwind, shadcn/ui
- **Backend**: Supabase (Auth, Postgres, Edge Functions)
- **Deployment**: Vercel

## Key Features

- **Ingestion**: Crawl URLs to build a knowledge base.
- **Privacy**: Automatic redaction of PII.
- **Generation**: Deterministic scenario-based conversation generation.
- **Evaluation**: Test your support bots against generated scenarios.

## Development

Run `npm run dev` to start the local server.