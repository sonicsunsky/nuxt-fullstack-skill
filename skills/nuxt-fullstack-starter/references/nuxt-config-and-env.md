# Configuration & Environment Reference

Production-ready templates for `nuxt.config.ts`, `.env.example`, `app.config.ts`, `main.css`, `i18n/`, `tsconfig.json`, and `eslint.config.mjs`.

## 1. `.env.example`

Nuxt automatically maps environment variables to `runtimeConfig` at runtime:
- `NUXT_PUBLIC_*` → `runtimeConfig.public.*` (exposed to browser & server — never store secrets here)
- `NUXT_*` → `runtimeConfig.*` (server-only — safe for API keys and secrets)

```dotenv
# ==============================================================================
# Site & Public Configuration (exposed to client via runtimeConfig.public)
# ==============================================================================
NUXT_PUBLIC_SITE_URL=http://localhost:3000
NUXT_PUBLIC_SITE_NAME=My Nuxt App
NUXT_PUBLIC_DEFAULT_OG_IMAGE=/images/og-cover.png

# ==============================================================================
# Server-Only Configuration (available ONLY inside server/ via useRuntimeConfig())
# ==============================================================================
NUXT_API_SECRET=replace-with-local-dev-secret
# NUXT_DATABASE_URL=
# NUXT_SESSION_PASSWORD=min-32-character-random-secret-for-nuxt-auth-utils
```

Create `.env` locally by copying `.env.example`, and make sure `.env` (and `.env.*` except `!.env.example`) is in `.gitignore`.

---

## 2. `nuxt.config.ts`

```ts
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Update this date when creating or upgrading the project
  compatibilityDate: "2026-01-01",

  devtools: { enabled: true },

  experimental: {
    asyncContext: true,
    // Preview Nuxt 5 typed routes early (optional)
    // typedPages: true,
  },

  // Runtime configuration overridden automatically by NUXT_* and NUXT_PUBLIC_* env vars
  runtimeConfig: {
    apiSecret: "",
    public: {
      siteUrl: "http://localhost:3000",
      siteName: "My Nuxt App",
      defaultOgImage: "/images/og-cover.png",
    },
  },

  modules: [
    "@nuxt/ui",
    "@nuxt/image",
    "@nuxt/eslint",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@nuxtjs/i18n",
    "@nuxtjs/seo",
  ],

  css: ["~/assets/css/main.css"],

  // Bundle Lucide icons locally for deterministic SSR & edge rendering without CDN requests
  icon: {
    serverBundle: {
      collections: ["lucide"],
    },
  },

  // Internationalization (@nuxtjs/i18n v10+)
  // Note: v10 lazy-loads locale JSON files automatically; do not set deprecated `lazy: true`.
  i18n: {
    strategy: "prefix_except_default",
    defaultLocale: "en",
    langDir: "locales",
    vueI18n: "./i18n.config.ts",
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    defaultDirection: "ltr",
    locales: [
      {
        code: "en",
        language: "en-US",
        file: "en.json",
        name: "English",
      },
      {
        code: "zh-CN",
        language: "zh-CN",
        file: "zh-CN.json",
        name: "简体中文",
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
  },

  // Site identity (@nuxtjs/seo)
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    name: process.env.NUXT_PUBLIC_SITE_NAME || "My Nuxt App",
    trailingSlash: false,
  },

  // Robots policy
  robots: {
    groups: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*"],
      },
    ],
  },

  // Multi-locale sitemap
  sitemap: {
    autoI18n: true,
    exclude: ["/api/**"],
  },

  // Avoid false-positive uppercase warnings on BCP-47 locale prefixes like /zh-CN
  linkChecker: {
    skipInspections: ["no-uppercase-chars"],
  },

  // Optional: disable dynamic OG image generation if using a static social cover image
  // (reduces build time and edge worker size)
  ogImage: {
    enabled: false,
  },

  seo: {
    automaticTwitterTags: true,
  },

  // Route-level headers & rendering strategy
  routeRules: {
    "/api/**": {
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    },
  },

  nitro: {
    minify: true,
  },
});
```

---

## 3. `app/assets/css/main.css`

Tailwind CSS v4 + Nuxt UI v4 CSS-first entry:

```css
@import "tailwindcss";
@import "@nuxt/ui";

@theme {
  --font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

body {
  @apply bg-default text-default antialiased transition-colors duration-200;
}
```

---

## 4. `app/app.config.ts`

```ts
export default defineAppConfig({
  ui: {
    colors: {
      primary: "emerald",
      neutral: "slate",
    },
  },
  brand: {
    name: "My Nuxt App",
    github: "",
  },
});
```

---

## 5. `i18n/i18n.config.ts` & Locale Files

`i18n/i18n.config.ts`:
```ts
export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: "en",
}));
```

`i18n/locales/en.json`:
```json
{
  "app": {
    "title": "My Nuxt App",
    "description": "Full-stack Nuxt 4 web application with Nuxt UI, Pinia, i18n, and SEO.",
    "tagline": "Production-ready Nuxt full-stack starter"
  },
  "nav": {
    "home": "Home",
    "about": "About"
  },
  "home": {
    "heroTitle": "Build Your Full-Stack App Faster",
    "heroDesc": "Nuxt 4, Nuxt UI v4, Tailwind CSS v4, Pinia, VueUse, i18n, SEO, and Nitro API routes wired and ready.",
    "counterLabel": "Pinia State Counter",
    "increment": "Increment",
    "apiTitle": "Full-Stack API Check",
    "apiButton": "Ping /api/health",
    "apiStatus": "Server Status"
  },
  "about": {
    "title": "About",
    "description": "Learn more about this Nuxt full-stack starter architecture."
  },
  "common": {
    "somethingWentWrong": "Something went wrong.",
    "goBackHome": "Back to Home",
    "toggleTheme": "Toggle color mode",
    "switchLanguage": "Switch language"
  }
}
```

`i18n/locales/zh-CN.json`:
```json
{
  "app": {
    "title": "我的 Nuxt 应用",
    "description": "基于 Nuxt 4、Nuxt UI、Pinia、i18n 与 SEO 的全栈应用脚手架。",
    "tagline": "开箱即用的 Nuxt 全栈开发脚手架"
  },
  "nav": {
    "home": "首页",
    "about": "关于"
  },
  "home": {
    "heroTitle": "更快构建你的全栈业务网站",
    "heroDesc": "已预配置 Nuxt 4、Nuxt UI v4、Tailwind CSS v4、Pinia、VueUse、国际化、SEO 与 Nitro 后端接口。",
    "counterLabel": "Pinia 状态管理示例",
    "increment": "点击 +1",
    "apiTitle": "全栈接口连通性测试",
    "apiButton": "请求 /api/health",
    "apiStatus": "服务端状态"
  },
  "about": {
    "title": "关于我们",
    "description": "了解当前 Nuxt 全栈脚手架的目录规划与核心架构。"
  },
  "common": {
    "somethingWentWrong": "页面出现了一些问题。",
    "goBackHome": "返回首页",
    "toggleTheme": "切换明暗主题",
    "switchLanguage": "切换语言"
  }
}
```

---

## 6. `tsconfig.json` & `eslint.config.mjs`

`tsconfig.json` (Nuxt 4 project references — generated by `nuxt prepare`):
```json
{
  "files": [],
  "references": [
    { "path": "./.nuxt/tsconfig.app.json" },
    { "path": "./.nuxt/tsconfig.server.json" },
    { "path": "./.nuxt/tsconfig.shared.json" },
    { "path": "./.nuxt/tsconfig.node.json" }
  ]
}
```

`eslint.config.mjs`:
```js
// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  rules: {
    "vue/multi-word-component-names": "off",
  },
});
```

`.gitignore`:
```gitignore
# Nuxt & build outputs
.nuxt
.output
.nitro
.cache
.data
dist

# Dependencies
node_modules

# Environment files
.env
.env.*
!.env.example

# Logs & OS files
*.log
.DS_Store
Thumbs.db
```
