# KOWSHIK.DEV — MERN Portfolio

A premium, developer-focused portfolio built as a complete MERN application.

## Stack

- React 19 + Vite frontend
- Node.js + Express REST API
- MongoDB + Mongoose inquiry persistence
- Helmet, CORS, request limits, validation, and spam protection
- Netlify frontend hosting with an Express API deployed as a Netlify Function
- Optional Render blueprint if a dedicated always-on API is preferred later

## Features

- Responsive portfolio, project filters, gallery lightbox, and live GitHub data
- Live architecture console backed by `/api/health` and `/api/portfolio`
- MongoDB-backed project inquiry form
- Floating AI portfolio concierge grounded in approved project and skill data
- AI project-brief analyzer with structured stack, feature, and delivery recommendations
- Server-side OpenAI Responses API integration with a no-key local intelligence fallback
- Cinematic page intro, pointer lighting, ambient grid, scroll reveals, animated status telemetry, and reduced-motion support
- Graceful frontend fallback when the API is unavailable

## Project structure

```text
src/
  assets/images/       Bundled project and reference images
  components/
    ai/                AI assistant interface
    layout/            Header, footer, ambient effects, and page intro
    sections/          Page-level portfolio sections
    ui/                Shared icons, reveal behavior, and UI primitives
  data/                Frontend portfolio content
  hooks/               Reusable React hooks
  lib/                 Browser API client
  styles/              Base and premium visual layers
server/                Express routes, models, services, and database config
netlify/functions/     Netlify serverless Express adapter
public/                Static files served without bundling
docs/                  Deployment documentation
legacy/                Preserved pre-React implementation files
```

## Local development

Requirements: Node.js 20.19+ and a MongoDB database.

```bash
npm install
copy .env.example .env
npm run dev
```

The full development command starts:

- Frontend: `http://127.0.0.1:5173`
- API: `http://127.0.0.1:5000`

Set `MONGODB_URI` in `.env` to a local MongoDB instance or a MongoDB Atlas connection string. Without it, the site and read-only API still work, but inquiry persistence stays offline.

To enable provider-backed AI, set these server-only values in `.env`:

```text
OPENAI_API_KEY=your-server-side-key
OPENAI_MODEL=gpt-5.6-luna
```

Never prefix the secret with `VITE_`; Vite-prefixed values are included in the browser bundle. Without an API key, both AI features continue to work using the curated local portfolio intelligence layer.

## API

```text
GET  /api/health
GET  /api/portfolio
POST /api/contact
POST /api/ai/chat
POST /api/ai/analyze
```

Contact body:

```json
{
  "name": "Client name",
  "email": "client@example.com",
  "projectType": "Full-stack product",
  "budget": "$1k – $3k",
  "message": "A useful project description with at least 20 characters."
}
```

## Production deployment on Netlify

The repository is ready for a single full-stack Netlify deployment. The committed configuration builds the Vite frontend into `dist`, deploys the Express API from `netlify/functions/api.js`, routes `/api/*` to that function, and preserves the React SPA fallback.

Do not set `VITE_API_URL` in Netlify. The browser uses the same-origin `/api` endpoint by default.

Add these variables in **Netlify > Project configuration > Environment variables**:

```text
MONGODB_URI=mongodb+srv://...
OPENAI_API_KEY=...             # optional; curated local AI works without it
OPENAI_MODEL=gpt-5.6-luna      # optional; this is already the code default
```

Runtime secrets must be added through the Netlify UI and must never be committed. After deploying, verify `https://YOUR-SITE.netlify.app/api/health`, then connect `kowshik.dev` from Netlify Domain management.

See [docs/NETLIFY_DEPLOY.md](./docs/NETLIFY_DEPLOY.md) for the complete launch and custom-domain checklist. Run `npm run check` before pushing.
