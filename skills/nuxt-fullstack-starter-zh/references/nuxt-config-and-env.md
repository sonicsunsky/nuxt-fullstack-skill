# 核心配置与环境变量参考（nuxt.config.ts & .env）

本文件提供开箱即用的 `nuxt.config.ts`、`.env.example`、`app.config.ts`、`main.css`、`i18n/`、`tsconfig.json` 与 `eslint.config.mjs` 完整生产级模板。

## 1. `.env.example`

Nuxt 在运行时会自动将环境变量映射到 `runtimeConfig`：
- `NUXT_PUBLIC_*` → `runtimeConfig.public.*`（会暴露到浏览器端，**切勿存放密钥**）
- `NUXT_*` → `runtimeConfig.*`（仅在 Nitro 服务端可见，安全存放 API Key 与密钥）

```dotenv
# ==============================================================================
# 站点与公开配置（通过 runtimeConfig.public 暴露给前后端）
# ==============================================================================
NUXT_PUBLIC_SITE_URL=http://localhost:3000
NUXT_PUBLIC_SITE_NAME=My Nuxt App
NUXT_PUBLIC_DEFAULT_OG_IMAGE=/images/og-cover.png

# ==============================================================================
# 服务端私有密钥配置（仅可在 server/ 内通过 useRuntimeConfig() 读取）
# ==============================================================================
NUXT_API_SECRET=replace-with-local-dev-secret
# NUXT_DATABASE_URL=
# NUXT_SESSION_PASSWORD=用于 nuxt-auth-utils 的至少 32 位随机密钥
```

本地开发时复制 `.env.example` 为 `.env`，并确保 `.gitignore` 已忽略 `.env` 及所有 `.env.*`（仅保留 `!.env.example`）。

---

## 2. `nuxt.config.ts`

```ts
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // 创建或升级项目时更新为当前日期
  compatibilityDate: "2026-01-01",

  devtools: { enabled: true },

  experimental: {
    asyncContext: true,
    // 如需提前体验 Nuxt 5 类型安全路由，可取消下方注释
    // typedPages: true,
  },

  // 运行时配置：自动被 .env 中的 NUXT_* 和 NUXT_PUBLIC_* 覆盖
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

  // 在构建期将 Lucide 图标打包至服务端，避免 SSR / 边缘部署依赖外链 CDN
  icon: {
    serverBundle: {
      collections: ["lucide"],
    },
  },

  // 国际化配置（@nuxtjs/i18n v10+）
  // 说明：v10 默认自动懒加载语言文件，无需再配置已废弃的 lazy: true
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

  // 站点身份信息（@nuxtjs/seo）
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    name: process.env.NUXT_PUBLIC_SITE_NAME || "My Nuxt App",
    trailingSlash: false,
  },

  // 搜索引擎爬虫策略
  robots: {
    groups: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*"],
      },
    ],
  },

  // 多语言站点地图
  sitemap: {
    autoI18n: true,
    exclude: ["/api/**"],
  },

  // 跳过 /zh-CN 这类标准 BCP-47 地区码的大写路径误报警告
  linkChecker: {
    skipInspections: ["no-uppercase-chars"],
  },

  // 可选：如使用静态社交分享图，关闭动态 OG 渲染可显著缩短构建时间并减小 Worker 体积
  ogImage: {
    enabled: false,
  },

  seo: {
    automaticTwitterTags: true,
  },

  // 路由级响应头与渲染规则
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

Tailwind CSS v4 + Nuxt UI v4 样式入口：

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

## 5. `i18n/i18n.config.ts` 与语言包

`i18n/i18n.config.ts`：
```ts
export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: "en",
}));
```

`i18n/locales/en.json`：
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

`i18n/locales/zh-CN.json`：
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

## 6. `tsconfig.json`、`eslint.config.mjs` 与 `.gitignore`

`tsconfig.json`（Nuxt 4 分层项目引用，由 `nuxt prepare` 生成）：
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

`eslint.config.mjs`：
```js
// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  rules: {
    "vue/multi-word-component-names": "off",
  },
});
```

`.gitignore`：
```gitignore
# Nuxt 与构建产物
.nuxt
.output
.nitro
.cache
.data
dist

# 依赖目录
node_modules

# 环境变量文件（仅提交 .env.example）
.env
.env.*
!.env.example

# 日志与系统文件
*.log
.DS_Store
Thumbs.db
```
