# Nuxt Full-Stack Starter Skill

[English](./README.md) | [简体中文](./README.zh-CN.md)

An open-source, bilingual (**English & Chinese**) **Agent Skill** collection that teaches AI coding assistants (Claude Code, Antigravity, Cursor, Codex, Windsurf, ChatGPT, etc.) how to bootstrap a clean, production-ready **Nuxt 4+ full-stack web application scaffold** from scratch.

Clone this repo or send `SKILL.md` to your AI assistant — it will verify/install the latest Node.js + npm + pnpm toolchain, install **only the essential latest dependencies**, configure `nuxt.config.ts` and `.env` with i18n and SEO out of the box, plan a clean `app/` + `server/` + `shared/` full-stack directory structure, and verify `typecheck`, `lint`, and `build` so you can immediately start building your business website.

---

## Core Tech Stack (Always Installed at `@latest`)

| Layer | Packages | Purpose |
| :--- | :--- | :--- |
| **Toolchain** | Node.js LTS (`>=22.12`, 24 recommended), latest `npm`, latest `pnpm` | Modern fast runtime & package management |
| **Full-Stack Framework** | `nuxt`, `vue`, `vue-router` | SSR/hybrid frontend + Nitro full-stack backend |
| **UI, CSS, Icons & Theme** | `@nuxt/ui`, `tailwindcss` (v4), `@iconify-json/lucide` | Reka UI components, Tailwind CSS v4, built-in `@nuxt/icon`, `@nuxt/fonts`, and dark/light `@nuxtjs/color-mode` (no conflicting `@nuxtjs/tailwindcss`) |
| **Media** | `@nuxt/image` | Progressive image optimization & lazy loading |
| **State & Utilities** | `@pinia/nuxt`, `pinia`, `@vueuse/nuxt`, `@vueuse/core` | Type-safe SSR state management + reactive composables |
| **i18n** | `@nuxtjs/i18n` | SEO-friendly `prefix_except_default` routing, automatic lazy locales, synced with Nuxt UI `<UApp :locale>` |
| **SEO** | `@nuxtjs/seo` | Sitemap, `robots.txt`, Schema.org JSON-LD, site config, link checker |
| **Validation & Quality** | `zod`, `@nuxt/eslint`, `eslint`, `typescript`, `vue-tsc` | End-to-end schema validation, linting, strict typechecking |

> **Why lean by default?** Business-specific packages (Auth, Drizzle DB, CMS, Charts, AI/MCP, Cloudflare/Vercel presets) are intentionally kept out of the base install and documented in `references/optional-modules.md` so AI can plug them in only when your project needs them.

---

## Repository Structure

```text
nuxt-fullstack-skill/
├── README.md                                  # English documentation
├── README.zh-CN.md                            # Chinese documentation
├── CHANGELOG.md                               # Release history & Nuxt 4 -> 5 updates
├── LICENSE                                    # MIT License
├── scripts/
│   ├── check-toolchain.mjs                    # Node / npm / pnpm version checker
│   └── scaffold-nuxt-fullstack.mjs            # Optional deterministic CLI scaffolder
└── skills/
    ├── nuxt-fullstack-starter/                # English Skill
    │   ├── SKILL.md
    │   ├── references/
    │   │   ├── nuxt-config-and-env.md
    │   │   ├── directory-architecture.md
    │   │   ├── optional-modules.md
    │   │   └── upgrade-roadmap.md
    │   └── scripts/check-toolchain.mjs
    └── nuxt-fullstack-starter-zh/             # Chinese Skill (完整中文版)
        ├── SKILL.md
        ├── references/
        │   ├── nuxt-config-and-env.md
        │   ├── directory-architecture.md
        │   ├── optional-modules.md
        │   └── upgrade-roadmap.md
        └── scripts/check-toolchain.mjs
```

---

## How to Use

### Method 1: Install via Agent Skills CLI (Recommended)

Compatible with Claude Code, Cursor, Antigravity, Codex, Windsurf, and other Agent Skills clients:

```bash
npx skills add sonicsunsky/nuxt-fullstack-skill
```

### Method 2: Manual Installation

Clone the repository and copy the skill folder you want into your agent's skills directory:

```bash
git clone https://github.com/sonicsunsky/nuxt-fullstack-skill.git

# Example: project-level skills directory
mkdir -p .agents/skills
cp -r nuxt-fullstack-skill/skills/nuxt-fullstack-starter .agents/skills/

# Or Chinese version:
cp -r nuxt-fullstack-skill/skills/nuxt-fullstack-starter-zh .agents/skills/
```

### Method 3: Direct Paste into Any AI Chat

Open [`skills/nuxt-fullstack-starter/SKILL.md`](./skills/nuxt-fullstack-starter/SKILL.md) (or the [Chinese version](./skills/nuxt-fullstack-starter-zh/SKILL.md)), attach or paste it to your AI assistant, and prompt:

> "Follow this skill to scaffold a Nuxt full-stack project in `./my-saas-app` named `Acme Studio` (`https://acmestudio.com`) with English and Simplified Chinese i18n, SEO, Pinia, and Nuxt UI v4. Verify `typecheck`, `lint`, and `build`."

### Method 4: Run the Deterministic Scaffolder Script Directly

```bash
node scripts/check-toolchain.mjs
node scripts/scaffold-nuxt-fullstack.mjs \
  --dir ./my-nuxt-app \
  --name "My Nuxt App" \
  --site-url "https://example.com" \
  --verify
```

---

## Generated Full-Stack Project Layout

```text
my-nuxt-app/
├── app/                   # Frontend (pages, layouts, components, composables, stores, middleware, plugins, assets)
├── i18n/                  # i18n.config.ts + locales/en.json + locales/zh-CN.json
├── server/                # Nitro backend (api/, middleware/, plugins/, routes/, utils/, types/)
├── shared/                # Isomorphic types & Zod schemas auto-imported by both app/ and server/
├── public/                # Static assets
├── nuxt.config.ts         # Full i18n, SEO, Nuxt UI, Lucide icon bundle, runtimeConfig & routeRules
├── .env.example & .env    # Separated NUXT_PUBLIC_* and server-only NUXT_* variables
└── tsconfig.json          # Nuxt 4 multi-target TypeScript project references
```

---

## Future-Proof Evolution (Nuxt 4 → Nuxt 5 & Nuxt UI v5)

This skill never pins outdated dependency versions — it installs `@latest` at scaffold time and includes a dedicated [`upgrade-roadmap.md`](./skills/nuxt-fullstack-starter/references/upgrade-roadmap.md) covering:
- `pnpm nuxt upgrade` routine update workflow
- Testing & migrating to **Nuxt 5** (`future.compatibilityVersion: 5`, Vite Environment API, case-sensitive routes, Nitro v3 / `nuxt/server`, `typedPages`)
- Upgrading **Nuxt UI v4 → v5.x** safely

---

## License

[MIT](./LICENSE) © sonicsunsky
