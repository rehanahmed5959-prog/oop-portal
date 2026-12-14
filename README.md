# OOP Exam Portal

A no-build study portal for an Object-Oriented Programming in C++ course. The frontend is `public/index.html`; its optional C++ playground backend forwards submissions to Judge0. The backend does not execute student code itself.

## Deploy

Choose a platform below. Each option serves the site and `/api/run`; a Judge0 service is needed to compile code. No application dependencies or build step are required.

### Vercel

Import this repository in Vercel and deploy with the default settings. The existing `api/run.js` is the `/api/run` serverless function; `vercel.json` sets its maximum duration.

### Cloudflare Workers

The included `wrangler.jsonc` serves `public/` as static assets and routes `/api/*` through the Worker adapter.

1. Install Node.js 18 or newer, then run `npx wrangler login`.
2. Set the required secrets (Wrangler prompts for each value):

   ```sh
   npx wrangler secret put JUDGE0_URL
   npx wrangler secret put JUDGE0_HEADERS
   ```

3. Deploy from the project root:

   ```sh
   npx wrangler deploy
   ```

Set optional runtime values such as `JUDGE0_WAIT` in the Cloudflare dashboard under **Workers & Pages → Settings → Variables and Secrets**. For local preview, use `npx wrangler dev` and a local `.dev.vars` file; do not commit secrets.

### Docker and Node.js hosts

For any host that runs a Node.js process or Docker container:

```sh
npm start
```

The server listens on `PORT` (default `3000`). Or build and run the included Docker image:

```sh
docker build -t oop-portal .
docker run --rm -p 3000:3000 -e JUDGE0_URL="https://your-judge0-host" -e JUDGE0_HEADERS='{"X-Auth-Token":"your-token"}' oop-portal
```

The same container can be deployed to Docker-capable providers such as Render, Railway, or Fly.io. Configure the Judge0 environment variables in the provider's secret/settings panel rather than in source code.

## Configure Judge0

`JUDGE0_URL` is required for code execution. `JUDGE0_HEADERS` is required if your provider needs authentication. For example, RapidAPI uses:

```json
{"X-RapidAPI-Key":"your-key","X-RapidAPI-Host":"judge0-ce.p.rapidapi.com"}
```

Self-hosted Judge0 with authentication can use:

```json
{"X-Auth-Token":"your-token"}
```

Optional variables:

| Variable | Default | Purpose |
|---|---:|---|
| `JUDGE0_WAIT` | `false` | Set to `true` to request a result in one call when the provider supports it. |
| `JUDGE0_LANGUAGE_ID` | `54` | Judge0 language ID (default is C++ GCC). |
| `CPU_LIMIT` | `3` | Judge0 CPU limit in seconds. |
| `WALL_LIMIT` | `8` | Judge0 wall-clock limit in seconds. |
| `MEM_LIMIT_KB` | `128000` | Judge0 memory limit in KB. |
| `RUN_RATE` | `12` | Per-instance run requests per IP per minute. |
| `POLL_RATE` | `240` | Per-instance status checks per IP per minute. |

Check your Judge0 plan and its limits before sharing the portal: free hosted plans may have small shared quotas. The in-memory rate limits and recent-result cache are best-effort per process/instance and are not a substitute for provider quotas or a shared rate limiter.

## Local checks

Run the app with `npm start` and open `http://localhost:3000`. Without Judge0 settings, the study content remains available and the playground displays that its compiler backend is not configured.

Never commit API keys, `.dev.vars`, or other deployment secrets. Configure them in the hosting provider's secret manager.
