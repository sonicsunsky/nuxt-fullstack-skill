# Optional Full-Stack Modules (Install Only When Needed)

Keep the core starter lean. Add these modules only when the user's business requirements call for them. Always install with `@latest`.

## 1. Authentication (`nuxt-auth-utils`)

Best for lightweight OAuth (GitHub, Google, etc.) and sealed encrypted cookie sessions across Node and Edge runtimes:

```bash
pnpm add nuxt-auth-utils@latest
```

Register `"nuxt-auth-utils"` in `nuxt.config.ts` `modules`, add `NUXT_SESSION_PASSWORD` (32+ chars) to `.env`, and create OAuth handlers under `server/api/auth/`.

- Alternatives: `@clerk/nuxt`, `@sidebase/nuxt-auth`, `@logto/nuxt`.

---

## 2. Database & ORM (`drizzle-orm`)

Type-safe SQL across SQLite, LibSQL/Turso, PostgreSQL, MySQL, and Cloudflare D1:

```bash
pnpm add drizzle-orm@latest
pnpm add -D drizzle-kit@latest
```

Recommended layout:
- `server/db/schema.ts` — Drizzle table definitions
- `server/db/index.ts` — DB connection factory
- `server/db/migrations/` — generated SQL migrations
- `drizzle.config.ts` — Drizzle Kit configuration

If deploying on Cloudflare with integrated D1/KV/Blob bindings, consider `@nuxthub/core@latest`.

---

## 3. Forms & Validation

`@nuxt/ui` v4 ships `<UForm>` with **native Standard Schema support** — you can pass a `zod` schema directly to `<UForm :schema="myZodSchema" :state="state">` without any extra library!

For complex multi-step or dynamic form ecosystems, optionally add `@vee-validate/nuxt@latest` or `@regle/nuxt@latest`.

---

## 4. Content / Blog / Documentation (`@nuxt/content`)

For Markdown/YAML/JSON file-based CMS (blogs, docs, changelogs):

```bash
pnpm add @nuxt/content@latest
```

---

## 5. Data Visualization

- Lightweight Vue charts: `nuxt-charts@latest`
- Enterprise charts / big-screen dashboards: `nuxt-echarts@latest`

---

## 6. AI & Agent Discoverability

- Expose `llms.txt` & AI-friendly metadata: `nuxt-ai-ready@latest` or `nuxt-llms@latest`
- Embed an MCP server inside Nitro: `@nuxtjs/mcp-toolkit@latest`
- LLM streaming SDK: `ai@latest` + provider package (e.g., `@ai-sdk/google@latest`, `@ai-sdk/openai@latest`)

---

## 7. Deployment Presets

Nitro deploys anywhere with zero code lock-in:

| Target | Command / Preset | Notes |
| :--- | :--- | :--- |
| **Node.js / Docker** | `pnpm build` (default `node-server`) | Run `node .output/server/index.mjs` |
| **Cloudflare Pages / Workers** | `nuxt build --preset cloudflare-pages` (or `cloudflare-module`) | Keep heavy client-only libs out of server bundle; bundle Lucide icons locally |
| **Vercel** | Auto-detected (`vercel`) | Supports ISR & edge/serverless functions |
| **Static Site (SSG)** | `pnpm generate` | Prerenders all public routes & localized paths |
