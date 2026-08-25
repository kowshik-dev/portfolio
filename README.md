# KOWSHIK.DEV — MERN Portfolio

A premium, developer-focused portfolio built as a complete MERN application.

## Stack

- React 19 + Vite frontend
- Node.js + Express REST API
- MongoDB + Mongoose inquiry persistence
- Helmet, CORS, request limits, validation, and spam protection
- Netlify configuration for the frontend
- Render blueprint for the Express API

## Features

- Responsive portfolio, project filters, gallery lightbox, and live GitHub data
- Live architecture console backed by `/api/health` and `/api/portfolio`
- MongoDB-backed project inquiry form
- Floating AI portfolio concierge grounded in approved project and skill data
- AI project-brief analyzer with structured stack, feature, and delivery recommendations
- Server-side OpenAI Responses API integration with a no-key local intelligence fallback
- Cinematic page intro, pointer lighting, ambient grid, scroll reveals, animated status telemetry, and reduced-motion support
- Graceful frontend fallback when the API is unavailable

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

## Production deployment

### Frontend on Netlify

The committed `netlify.toml` already configures:

```text
Build command: npm run build
Publish directory: dist
```

Add this Netlify environment variable after deploying the API:

```text
VITE_API_URL=https://your-api.onrender.com/api
```

### API on Render

Create a Render Blueprint from this repository using `render.yaml`, then set:

```text
MONGODB_URI=mongodb+srv://...
OPENAI_API_KEY=...
OPENAI_MODEL=gpt-5.6-luna
CLIENT_ORIGINS=https://kowshik.dev,https://www.kowshik.dev
```

Run `npm run check` before deploying.
