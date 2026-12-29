---
name: nuxt-fullstack-starter
description: Bootstrap a production-ready Nuxt 4+ full-stack web application scaffold with Nuxt UI v4+, Tailwind CSS v4, Pinia, VueUse, Nuxt Image, Lucide icons, @nuxtjs/i18n, @nuxtjs/seo, TypeScript, and ESLint. Always use this skill when the user wants to initialize, scaffold, or set up a modern Nuxt full-stack project, install the latest Node/npm/pnpm toolchain for Nuxt, configure nuxt.config.ts and .env files with i18n and SEO out of the box, plan a full-stack app/ + server/ + shared/ directory layout, or upgrade an existing Nuxt 4 starter toward Nuxt 5 and Nuxt UI v5.
---

# Nuxt Full-Stack Starter Skill

Build a clean, production-grade Nuxt 4+ full-stack web application scaffold that works out of the box for real business websites. Every dependency is installed at its latest compatible version rather than pinned to stale releases, and only essential full-stack foundations are installed by default—leaving business-specific integrations as opt-in add-ons.

## Core Principles

1. **Latest-first, lean core**: Install `@latest` versions of the core stack only. Never bloat a fresh project with unneeded business packages (PDF parsers, OCR, payment SDKs, etc.) unless the user asks for them.
2. **Avoid module conflicts**: `@nuxt/ui` v4+ already bundles Tailwind CSS v4 (`@tailwindcss/vite`), `@nuxt/icon`, `@nuxt/fonts`, and `@nuxtjs/color-mode`. Do **not** install `@nuxtjs/tailwindcss` alongside `@nuxt/ui` v4+, as it causes Tailwind v3/v4 plugin collisions.
3. **Full-stack by convention**: Use the Nuxt 4+ directory architecture (`app/` for frontend, `server/` for Nitro backend APIs, `shared/` for isomorphic types/utils auto-imported by both sides, `i18n/` for locales).
4. **SEO & i18n from day one**: Configure `@nuxtjs/i18n` (`prefix_except_default` strategy) and `@nuxtjs/seo` (sitemap, robots, schema.org, site config) cleanly so localized routes, canonical tags, `hreflang`, and Nuxt UI component locales stay in sync.
5. **Upgrade-ready by design**: Follow Nuxt 5 compatibility conventions (typed `app/` structure, explicit `compatibilityDate`, `pnpm nuxt upgrade` workflow) so future migrations to Nuxt 5 and Nuxt UI v5 require minimal effort.

---

## Step-by-Step Workflow

### Step 1: Clarify Project Basics (Ask Only What's Missing)

Before running commands, check if the user already provided these details. If not, confirm concisely (or use sensible defaults when the user asks for "just build it with defaults"):
- **Project directory / name** (e.g., `my-nuxt-app`)
- **Site name & canonical URL** (default: `My Nuxt App` / `http://localhost:3000` in dev, configurable via `.env`)
- **Languages** (default: English `en` + Simplified Chinese `zh-CN`, default locale `en`)
- **Optional add-ons needed now?** (Auth, Database/Drizzle, AI/MCP, or specific deployment target such as Cloudflare / Vercel / Node Docker — see `references/optional-modules.md`)

---

### Step 2: Check & Install Latest Toolchain (Node.js, npm, pnpm)

Check the local runtime first. Run the bundled checker if available (`node scripts/check-toolchain.mjs`) or inspect directly:

```bash
node -v && npm -v && pnpm -v
```

**Version requirements**:
- **Node.js**: Active LTS or Current (`>= 22.12.0`; Node 24 LTS recommended)
- **npm**: Latest (`npm install -g npm@latest`)
- **pnpm**: Latest (`>= 10.x`, e.g., `12.x`)

If any tool is missing or outdated, guide or execute the appropriate OS command:

- **macOS / Linux (recommended via `fnm` or `nvm`)**:
  ```bash
  # Using fnm (fast cross-platform Node manager)
  fnm install --lts && fnm use --lts
  # Or nvm
  nvm install --lts && nvm use --lts
  # Update npm & enable latest pnpm via Corepack (or `pnpm self-update`)
  npm install -g npm@latest
  corepack enable
  corepack prepare pnpm@latest --activate
  # If pnpm is already installed: pnpm self-update
  ```
- **Windows (PowerShell)**:
  ```powershell
  # Install or upgrade Node.js LTS via winget (or fnm)
  winget install OpenJS.NodeJS.LTS
  # Update npm and install/activate latest pnpm
  npm install -g npm@latest
  corepack enable
  corepack prepare pnpm@latest --activate
  # Fallback if Corepack is disabled in your environment:
  # npm install -g pnpm@latest
  ```

Always record the installed versions in `package.json` (`engines` and `packageManager`) and `.node-version` so teammates and CI match the runtime.

---

### Step 3: Initialize Project & Install Essential Latest Dependencies

Create the project directory (or initialize in an empty target folder) and install **only** the essential full-stack stack using `@latest`:

```bash
mkdir my-nuxt-app && cd my-nuxt-app
pnpm init
```

Install core runtime dependencies (`dependencies`):

```bash
pnpm add \
  nuxt@latest \
  vue@latest \
  vue-router@latest \
  @nuxt/ui@latest \
  @nuxt/image@latest \
  @pinia/nuxt@latest \
  pinia@latest \
  @vueuse/nuxt@latest \
  @vueuse/core@latest \
  @nuxtjs/i18n@latest \
  @nuxtjs/seo@latest \
  zod@latest
```

Install core development dependencies (`devDependencies`):

```bash
pnpm add -D \
  tailwindcss@latest \
  @iconify-json/lucide@latest \
  @nuxt/eslint@latest \
  eslint@latest \
  @types/node@latest \
  "typescript@^6" \
  vue-tsc@latest
```

> **TypeScript version note**: Pin `typescript@^6` while `vue-tsc@3.x` relies on JS TypeScript's `./lib/tsc` export (TypeScript 7+ native `tsgo` removed that subpath). Upgrade to `typescript@latest` once `vue-tsc` adds full TS 7 support.

> **Why each package is included (and nothing extra)**:
> - `nuxt` + `vue` + `vue-router`: Core SSR/hybrid full-stack framework (Nitro server + Vue 3).
> - `@nuxt/ui` + `tailwindcss`: Accessible UI components (Reka UI) + Tailwind CSS v4 + built-in `@nuxt/icon`, `@nuxt/fonts`, `@nuxtjs/color-mode`.
> - `@iconify-json/lucide`: Local icon pack so SSR/prerendered pages resolve Lucide icons deterministically with zero external CDN requests.
> - `@nuxt/image`: Responsive image optimization, lazy loading, and multi-provider transforms.
> - `@pinia/nuxt` + `pinia`: Official type-safe state management with SSR hydration.
> - `@vueuse/nuxt` + `@vueuse/core`: Composable utilities (storage, breakpoints, clipboard, debounce, etc.).
> - `@nuxtjs/i18n`: Internationalization with SEO-friendly localized routing (`prefix_except_default`) and automatic lazy locale loading.
> - `@nuxtjs/seo`: Unified SEO suite (sitemap, robots.txt, schema.org JSON-LD, site config, link checker).
> - `zod`: Runtime validation for Nitro API inputs (`readValidatedBody` / `getValidatedQuery`) and shared schemas.
> - `@nuxt/eslint` + `eslint` + `typescript` + `vue-tsc`: Official linting and strict typechecking (`pnpm typecheck`).

Create `.npmrc` and `pnpm-workspace.yaml` in the project root so pnpm v10+/v12+ hoists Nuxt module peers cleanly and permits trusted Nuxt build scripts (`esbuild`, `vue-demi`, `sharp`, `@parcel/watcher`) without `ERR_PNPM_IGNORED_BUILDS`:
```ini
# .npmrc
shamefully-hoist=true
```
```yaml
# pnpm-workspace.yaml
allowBuilds:
  "@parcel/watcher": true
  esbuild: true
  sharp: true
  unrs-resolver: true
  vue-demi: true
```

Set `package.json` `"type": "module"`, `"private": true`, and standard scripts:
```json
{
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "generate": "nuxt generate",
    "preview": "nuxt preview",
    "postinstall": "nuxt prepare",
    "typecheck": "nuxt typecheck",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "upgrade:nuxt": "nuxt upgrade"
  }
}
```

---

### Step 4: Scaffold Full-Stack Directory Architecture

Create the standard Nuxt 4+ full-stack directory tree. Read `references/directory-architecture.md` for starter file contents and conventions.

```text
my-nuxt-app/
├── app/                         # Frontend (Vue 3 + Nuxt UI)
│   ├── assets/css/main.css      # Tailwind v4 + @nuxt/ui entry
│   ├── components/              # Auto-imported UI components (AppHeader, LanguageSwitcher, ColorModeButton)
│   ├── composables/             # Auto-imported Vue composables (useAppSeo, etc.)
│   ├── layouts/default.vue      # Shared page shell (header, main slot, footer)
│   ├── middleware/              # Route middleware
│   ├── pages/                   # File-based routes (index.vue, about.vue)
│   ├── plugins/                 # Nuxt client/server plugins
│   ├── stores/                  # Pinia stores (e.g. app.ts)
│   ├── types/                   # Frontend-only TypeScript types
│   ├── utils/                   # Frontend-only pure helpers
│   ├── app.config.ts            # Reactive UI theme & brand config
│   ├── app.vue                  # Root wrapper (<UApp :locale="uiLocale">, global SEO & schema)
│   └── error.vue                # Global error page
├── i18n/                        # Internationalization (@nuxtjs/i18n v10+)
│   ├── i18n.config.ts           # vue-i18n runtime options
│   └── locales/
│       ├── en.json              # English messages
│       └── zh-CN.json           # Simplified Chinese messages
├── server/                      # Nitro full-stack backend
│   ├── api/                     # REST/JSON endpoints (e.g. health.get.ts, demo/echo.post.ts)
│   ├── middleware/              # Server request middleware (logging, security headers)
│   ├── plugins/                 # Nitro lifecycle plugins
│   ├── routes/                  # Non-/api server routes
│   ├── types/                   # Server-only types
│   └── utils/                   # Auto-imported backend helpers (validation, responses)
├── shared/                      # Isomorphic layer (auto-imported in BOTH app/ and server/)
│   ├── types/                   # Shared API DTOs & domain interfaces
│   └── utils/                   # Shared Zod schemas, constants, formatters
├── public/                      # Static assets served at / (favicon.ico, images/)
├── .env.example                 # Committed environment variable template
├── .env                         # Local secrets & overrides (gitignored)
├── .gitignore
├── .node-version
├── .npmrc
├── eslint.config.mjs
├── nuxt.config.ts
├── package.json
└── tsconfig.json
```

---

### Step 5: Configure `nuxt.config.ts`, `.env`, i18n, SEO, and CSS

Read `references/nuxt-config-and-env.md` and generate:
1. `nuxt.config.ts` — wires `modules`, `css`, `runtimeConfig`, `i18n`, `site`, `robots`, `sitemap`, `icon.serverBundle`, `linkChecker`, and `routeRules`.
   - Set `compatibilityDate` to the current date (e.g., today's ISO date `YYYY-MM-DD`).
   - Keep `linkChecker.skipInspections: ["no-uppercase-chars"]` if using BCP-47 locale prefixes like `/zh-CN` so prerender/build does not emit false-positive warnings.
   - Set `routeRules: { "/api/**": { headers: { "X-Robots-Tag": "noindex, nofollow" } } }` so search engines never index API endpoints.
2. `.env.example` and `.env` — separate public (`NUXT_PUBLIC_*`) and server-only (`NUXT_*`) runtime variables cleanly. Never commit `.env` with real secrets.
3. `app/assets/css/main.css` — Tailwind CSS v4 + Nuxt UI v4 entry (`@import "tailwindcss"; @import "@nuxt/ui";`).
4. `app/app.config.ts` — Nuxt UI primary/neutral palette and brand settings.
5. `i18n/i18n.config.ts` + `i18n/locales/en.json` + `i18n/locales/zh-CN.json`.
6. `app/app.vue` — binds `<UApp :locale="uiLocale">` to `useI18n()`, registers `useLocaleHead`, `useSeoMeta`, and `useSchemaOrg`.
7. `eslint.config.mjs` and `tsconfig.json` (using Nuxt 4 project references `.nuxt/tsconfig.*.json`).

---

### Step 6: Verify Out-of-the-Box Readiness

After generating all files, always run verification commands to confirm the scaffold is genuinely ready for business development:

```bash
pnpm postinstall        # runs `nuxt prepare` to generate .nuxt/ types & tsconfig references
pnpm typecheck          # runs `nuxt typecheck` (vue-tsc)
pnpm lint               # verifies ESLint passes
pnpm build              # verifies production SSR + Nitro server build succeeds
```

Start the dev server (`pnpm dev`) or smoke-test `/`, `/zh-CN`, and `/api/health` when the user wants a live verification. Report:
- Installed versions of Node, npm, pnpm, Nuxt, Nuxt UI, i18n, SEO, Pinia
- File tree created
- Next commands (`pnpm dev`, `pnpm typecheck`, `pnpm build`) and where to start adding business pages (`app/pages/`) and backend APIs (`server/api/`).

---

## Progressive Disclosure References

Read these reference files only when needed for the user's task:

- **`references/nuxt-config-and-env.md`** — Full production templates for `nuxt.config.ts`, `app.config.ts`, `.env.example`, `tsconfig.json`, `eslint.config.mjs`, `main.css`, and `i18n/` setup. Read during Step 5.
- **`references/directory-architecture.md`** — Starter code for `app.vue`, `error.vue`, `layouts/default.vue`, `pages/index.vue`, `stores/app.ts`, `composables/useAppSeo.ts`, `server/api/health.get.ts`, and `shared/utils/schemas.ts`. Read during Step 4.
- **`references/optional-modules.md`** — Plug-and-play recipes when the user asks to add Auth (`nuxt-auth-utils`), Database (`drizzle-orm` + SQLite/Postgres), Forms (`@vee-validate/nuxt` / UForm + Zod), Charts, AI/MCP (`nuxt-ai-ready`, `@nuxtjs/mcp-toolkit`), or Deployment presets (Cloudflare Pages/Workers, Vercel, Node Docker).
- **`references/upgrade-roadmap.md`** — Long-term maintenance & migration guide for upgrading to Nuxt 4.x latest, previewing/migrating to **Nuxt 5** (`future.compatibilityVersion: 5`, Nitro v3, Vite Environment API), and migrating **Nuxt UI v4 -> v5.x**. Read whenever the user asks about upgrades or future-proofing.
