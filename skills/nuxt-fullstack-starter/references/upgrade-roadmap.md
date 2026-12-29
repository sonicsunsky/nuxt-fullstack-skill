# Upgrade & Future-Proofing Roadmap (Nuxt 4 → Nuxt 5 & Nuxt UI v4 → v5)

This skill is designed to stay evergreen across major Nuxt and Nuxt UI releases. Follow this guide when upgrading an existing scaffold or adapting the skill to new major versions.

---

## 1. Routine Minor & Patch Upgrades (Nuxt 4.x & Modules)

### Upgrade Nuxt Core
Use the official Nuxt CLI upgrader:

```bash
pnpm nuxt upgrade
```

### Upgrade Core Ecosystem Modules
Review outdated packages first before bumping:

```bash
pnpm outdated
pnpm update --interactive --latest
```

After every upgrade:
1. Update `compatibilityDate` in `nuxt.config.ts` only after verifying breaking defaults.
2. Run full verification:
   ```bash
   pnpm postinstall && pnpm typecheck && pnpm lint && pnpm build
   ```

---

## 2. Preparing for & Migrating to Nuxt 5

From Nuxt 4.2+, you can opt in to Nuxt 5 defaults incrementally using `future.compatibilityVersion`:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 5,
  },
});
```

### Key Nuxt 5 Breaking Changes to Plan For

1. **Vite Environment API (`experimental.viteEnvironmentApi`)**:
   - Enabled by default; custom Vite plugins should avoid legacy client/server assumptions and use Environment API hooks.
2. **Case-Sensitive Routing**:
   - Page routes match URL casing strictly (consistent with Nitro): `/About` no longer matches `app/pages/about.vue`. Always keep file names and links lowercase.
3. **Typed Pages & Static Route Matching**:
   - `experimental.typedPages` and early 404 static route matching become defaults — ensure `<NuxtLink>` paths are valid and typed.
4. **Navigation Security & Ergonomics**:
   - `navigateTo(url, { open })` adds `noopener` by default and requires `external: true` for absolute external URLs.
   - `navigateTo` inside route middleware stops subsequent middleware execution immediately (early return).
5. **Head & SEO Composables**:
   - Server-only head composables (`useServerHead`, `useServerHeadSafe`, `useServerSeoMeta`) are no longer auto-imported; prefer `useHead` and `useSeoMeta` (Unhead v3+ with Capo sorting always on).
6. **Nitro v3 & `nuxt/server`**:
   - Nitro v3 introduces updated route-rule patterns and `h3` v2 semantics (`nuxt/server`). Avoid deep internal `h3` v1 APIs; stick to standard `defineEventHandler`, `getQuery`, `readValidatedBody`, `createError`, and `setHeader`.
7. **State & Error Boundaries**:
   - `clearNuxtState` resets state to initial `useState` defaults instead of `undefined`.
   - `<NuxtErrorBoundary>` catches SSR errors in its default slot automatically.
8. **Component Islands v2 & ClientOnly Placeholders**:
   - Client-only components render comment node placeholders instead of `<div>` during SSR — avoid CSS selectors targeting wrapper `<div>` placeholders.
9. **CSS Defaults**:
   - PostCSS `autoprefixer`/`cssnano` defaults and dev CSS sourcemaps are turned off by default (Tailwind CSS v4 handles vendor prefixing via Lightning CSS automatically).

---

## 3. Preparing for Nuxt UI v5.x

When `@nuxt/ui` releases v5.x:
1. Check official release notes at `https://ui.nuxt.com` for:
   - Peer Tailwind CSS version compatibility
   - Theme token changes in `app/assets/css/main.css` and `app/app.config.ts`
   - Component prop or slot renames (e.g., `UApp`, `UDropdownMenu`, `UModal`, `UForm`)
2. Run Nuxt UI's official codemod if provided, then verify:
   ```bash
   pnpm add @nuxt/ui@latest
   pnpm postinstall && pnpm typecheck && pnpm build
   ```
3. Check whether `@nuxt/icon`, `@nuxt/fonts`, and `@nuxtjs/color-mode` remain bundled by `@nuxt/ui` before adding separate packages.

---

## 4. Maintaining This Skill Over Time

When a new major version (e.g., Nuxt 5.0 stable or Nuxt UI 5.0 stable) launches:
1. Update the version references and config diffs in:
   - `skills/nuxt-fullstack-starter/SKILL.md` & `references/`
   - `skills/nuxt-fullstack-starter-zh/SKILL.md` & `references/`
   - `scripts/scaffold-nuxt-fullstack.mjs`
2. Smoke-test `scripts/scaffold-nuxt-fullstack.mjs` against a fresh directory with `pnpm typecheck && pnpm build`.
3. Record the release in `CHANGELOG.md` and tag a new SemVer release on GitHub (`v1.x.0` / `v2.0.0`).
