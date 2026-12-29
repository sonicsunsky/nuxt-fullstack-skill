# Changelog

All notable changes to `nuxt-fullstack-skill` are documented in this file.

## [1.0.0] - 2026-12-29

### Added
- **Bilingual Agent Skills**:
  - `skills/nuxt-fullstack-starter/` (English primary skill + progressive-disclosure references + bundled toolchain checker)
  - `skills/nuxt-fullstack-starter-zh/` (Complete Chinese skill + progressive-disclosure references + bundled toolchain checker)
- **Core Stack Architecture** (verified against Nuxt `4.7.x`, Nuxt UI `4.13.x`, Tailwind CSS `4.3.x`, `@nuxtjs/i18n` `10.8.x`, `@nuxtjs/seo` `6.2.x`, Pinia `4.x`, VueUse `15.x`, Zod `4.x`):
  - Latest Node.js LTS + npm + pnpm installation and verification workflow (`scripts/check-toolchain.mjs`)
  - Lean full-stack dependency baseline without business-specific bloat
  - Production `nuxt.config.ts` & `.env.example` templates with i18n (`prefix_except_default`), SEO (`sitemap`, `robots`, `schema.org`, `linkChecker`), local Lucide icon bundling, and `runtimeConfig` separation
  - Full-stack `app/` + `server/` + `shared/` + `i18n/` directory blueprint & starter templates
  - Optional add-on reference (`references/optional-modules.md`) for Auth, Drizzle ORM, CMS, Charts, AI/MCP, and deployment presets
  - Future-proofing upgrade roadmap (`references/upgrade-roadmap.md`) covering `pnpm nuxt upgrade`, Nuxt 5 (`future.compatibilityVersion: 5`, Nitro v3, Vite Environment API), and Nuxt UI v5.x
- **Deterministic CLI Scaffolder**: `scripts/scaffold-nuxt-fullstack.mjs` for one-command full-stack project creation and verification.
- **Bilingual Documentation**: `README.md` (English) and `README.zh-CN.md` (Simplified Chinese).
