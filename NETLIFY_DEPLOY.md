# Netlify launch checklist

This project deploys the React/Vite frontend and Express API together on Netlify. MongoDB remains on MongoDB Atlas.

## 1. Push the latest code

```bash
git add .
git commit -m "Prepare full-stack Netlify deployment"
git push origin main
```

## 2. Import the repository

1. In Netlify, select **Add new project > Import an existing project**.
2. Choose GitHub and select this repository.
3. Keep the base directory empty.
4. Netlify will read these committed values from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
5. Deploy the project.

Do not add a Netlify `VITE_API_URL`. If an older value points to Render or another host, delete it. Production requests should stay on `/api` so frontend and API share one origin.

## 3. Add server-side environment variables

Open **Project configuration > Environment variables** and add:

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | For contact persistence | MongoDB Atlas SRV connection string |
| `OPENAI_API_KEY` | Optional | Enables provider-backed portfolio AI |
| `OPENAI_MODEL` | Optional | Defaults to `gpt-5.6-luna` |
| `CLIENT_ORIGINS` | Optional | Extra comma-separated origins; `kowshik.dev`, `www`, localhost, and Netlify previews are already allowed |

After changing a runtime variable, trigger a new deploy so the Functions environment receives it.

For MongoDB Atlas, create a dedicated database user with a strong password and only the permissions this application needs. Atlas Network Access must also allow connections from the deployed function environment. If you cannot use private networking or a fixed outbound IP, configure the Atlas access list appropriately and keep database credentials tightly scoped.

## 4. Verify the Netlify URL

Check these URLs before connecting the custom domain:

```text
https://YOUR-SITE.netlify.app/
https://YOUR-SITE.netlify.app/api/health
https://YOUR-SITE.netlify.app/api/portfolio
```

`/api/health` should return `"ok": true`. Its `database` value becomes `connected` when `MONGODB_URI` and Atlas Network Access are correct. Its `ai` value becomes `openai` when `OPENAI_API_KEY` is configured.

Also submit one real contact-form test and ask one question in the AI assistant.

## 5. Connect `kowshik.dev`

1. Open **Domain management > Add a domain** in Netlify.
2. Add `kowshik.dev`, then add `www.kowshik.dev` as an alias.
3. Select the preferred primary domain; using `kowshik.dev` as primary matches the application defaults.
4. Follow the exact DNS records shown by Netlify. You can either delegate nameservers to Netlify DNS or keep the current DNS provider and add Netlify's displayed records.
5. Wait for DNS verification and Netlify's TLS certificate to finish provisioning.
6. Confirm both HTTP and HTTPS variants resolve to the chosen primary domain.

## 6. Redeploy workflow

Every push to `main` triggers a new production deploy. If a deploy fails, inspect **Deploys > Deploy log**. If an API request fails after a successful build, inspect **Logs > Functions > api**.
