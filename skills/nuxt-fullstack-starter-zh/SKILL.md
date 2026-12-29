---
name: nuxt-fullstack-starter-zh
description: 一键搭建生产级 Nuxt 4+ 全栈 Web 应用开发环境脚手架，默认集成 Nuxt UI v4+、Tailwind CSS v4、Pinia、VueUse、Nuxt Image、Lucide 图标、@nuxtjs/i18n 国际化、@nuxtjs/seo、TypeScript 与 ESLint。每当用户想要初始化或搭建 Nuxt 全栈项目、安装最新版 Node/npm/pnpm 工具链、配置开箱即用的 nuxt.config.ts 与 .env 环境变量、规划全栈前后端目录结构（app/ + server/ + shared/），或将 Nuxt 4 / Nuxt UI v4 脚手架平滑升级演进至 Nuxt 5 / Nuxt UI v5 时，务必使用本 skill。
---

# Nuxt 全栈开发脚手架 Skill（中文版）

帮助 AI 从零搭建一个**干净、规范、开箱即用**的 Nuxt 4+ 全栈 Web 应用脚手架，让开发者拉取或生成项目后即可直接投入业务网站开发。所有核心依赖均按 `@latest` 安装最新兼容版本，只装全栈必备底座，避免引入业务无关的冗余依赖；扩展模块则按需插拔。

## 核心设计原则

1. **最新依赖、精简底座**：默认仅安装全栈业务网站必备的 `@latest` 核心依赖，不预装特定业务的重量级包（如 PDF 解析、OCR、支付 SDK、AI SDK 等），需要时按 `references/optional-modules.md` 按需接入。
2. **规避模块冲突**：`@nuxt/ui` v4+ 已内置 Tailwind CSS v4（`@tailwindcss/vite`）、`@nuxt/icon`、`@nuxt/fonts` 与 `@nuxtjs/color-mode`。**切勿**同时安装 `@nuxtjs/tailwindcss`，否则会引发 Tailwind v3/v4 插件冲突。
3. **约定式全栈架构**：严格遵循 Nuxt 4+ 官方目录分层（`app/` 负责前端，`server/` 负责 Nitro 后端接口，`shared/` 存放前后端同构共享的类型与校验规则并自动导入，`i18n/` 管理多语言）。
4. **首日即具备国际化与 SEO**：开箱配置 `@nuxtjs/i18n`（`prefix_except_default` 路由策略）与 `@nuxtjs/seo`（Sitemap、Robots、Schema.org、站点元信息），自动同步 `hreflang`、Canonical 与 Nuxt UI 组件语言包。
5. **面向未来持续演进**：默认遵循 Nuxt 5 兼容规范（标准 `app/` 目录、显式 `compatibilityDate`、`pnpm nuxt upgrade` 升级流），方便后续低成本升级至 Nuxt 5 与 Nuxt UI v5.x。

---

## 执行步骤

### 第一步：确认项目基础信息（仅询问缺失项）

在执行命令前，先查看用户是否已提供以下信息；若用户说“按默认配置直接建”，则直接使用推荐默认值：
- **项目目录 / 名称**（默认：`my-nuxt-app`）
- **站点名称与线上域名**（默认：`My Nuxt App` / 开发期 `http://localhost:3000`，通过 `.env` 配置）
- **支持语言**（默认：英文 `en` + 简体中文 `zh-CN`，默认语言 `en`）
- **是否需要立即启用可选模块？**（如登录认证、Drizzle 数据库、AI/MCP 或特定部署预设，详见 `references/optional-modules.md`）

---

### 第二步：检查并安装最新版 Node.js、npm 与 pnpm

先检查本机运行环境，可运行随附检查脚本 `node scripts/check-toolchain.mjs` 或直接执行：

```bash
node -v && npm -v && pnpm -v
```

**版本要求**：
- **Node.js**：最新 Active LTS 或 Current（`>= 22.12.0`，推荐 Node 24 LTS）
- **npm**：最新版本（`npm install -g npm@latest`）
- **pnpm**：最新版本（`>= 10.x`，如 `12.x`）

如缺失或版本过旧，按操作系统引导或执行安装升级：

- **macOS / Linux（推荐使用 `fnm` 或 `nvm`）**：
  ```bash
  # 使用 fnm 安装最新 LTS
  fnm install --lts && fnm use --lts
  # 或使用 nvm
  nvm install --lts && nvm use --lts
  # 升级 npm 并通过 Corepack 启用最新版 pnpm（已安装 pnpm 时可直接 pnpm self-update）
  npm install -g npm@latest
  corepack enable
  corepack prepare pnpm@latest --activate
  ```
- **Windows（PowerShell）**：
  ```powershell
  # 通过 winget 安装或更新 Node.js LTS（或使用 fnm）
  winget install OpenJS.NodeJS.LTS
  # 升级 npm 并启用最新版 pnpm
  npm install -g npm@latest
  corepack enable
  corepack prepare pnpm@latest --activate
  # 若环境禁用 Corepack，可改用：
  # npm install -g pnpm@latest
  ```

安装完成后，将当前 Node 与 pnpm 版本写入项目根目录的 `.node-version` 及 `package.json` 的 `engines` / `packageManager` 字段，确保团队成员与 CI 环境一致。

---

### 第三步：初始化项目并安装最新必备依赖

创建项目目录（或在空目录中初始化），使用 `@latest` 仅安装核心必备依赖：

```bash
mkdir my-nuxt-app && cd my-nuxt-app
pnpm init
```

安装运行时核心依赖（`dependencies`）：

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

安装开发与质量保障依赖（`devDependencies`）：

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

> **TypeScript 版本兼容性说明**：`vue-tsc@3.x` 依赖 JS 版 TypeScript 的 `./lib/tsc` 导出路径，而 TypeScript 7+（原生 `tsgo`）移除了该导出。因此当前显式使用 `typescript@^6`，待 `vue-tsc` 正式支持 TS 7 后再切换为 `typescript@latest`。

> **必备依赖选型说明（精简无冗余）**：
> - `nuxt` + `vue` + `vue-router`：Nuxt 全栈核心框架（SSR/混合渲染 + Nitro 服务端引擎）。
> - `@nuxt/ui` + `tailwindcss`：基于 Reka UI 与 Tailwind CSS v4 的官方 UI 组件库，自带 `@nuxt/icon`、`@nuxt/fonts` 与 `@nuxtjs/color-mode`（明暗主题）。
> - `@iconify-json/lucide`：本地图标集，确保 SSR、静态预渲染及边缘部署时离线稳定解析 Lucide 图标，无外链 CDN 失败风险。
> - `@nuxt/image`：图片懒加载、响应式裁切与多图床优化。
> - `@pinia/nuxt` + `pinia`：Vue/Nuxt 官方状态管理，原生支持 SSR 水合。
> - `@vueuse/nuxt` + `@vueuse/core`：高频组合式工具函数集合（响应式存储、断点、剪贴板、防抖节流等）。
> - `@nuxtjs/i18n`：国际化模块（v10+ 自动懒加载语言包，支持 SEO 友好的 `prefix_except_default` 路由）。
> - `@nuxtjs/seo`：一站式 SEO 套件（自动 Sitemap、Robots、Schema.org JSON-LD、站点配置与断链检查）。
> - `zod`：前后端共享的数据结构校验（配合 Nitro `readValidatedBody` 与 Nuxt UI `<UForm>`）。
> - `@nuxt/eslint` + `eslint` + `typescript` + `vue-tsc`：官方代码规范检查与类型检查。

在项目根目录创建 `.npmrc` 与 `pnpm-workspace.yaml`，避免 pnpm 严格隔离导致 Nuxt 模块解析异常，并放行 pnpm v10+/v12+ 下的可信构建脚本（避免 `pnpm add` 触发 `ERR_PNPM_IGNORED_BUILDS`）：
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

配置 `package.json` 的 `"type": "module"`、`"private": true` 与标准脚本：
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

### 第四步：规划并生成全栈前后端目录结构

按 Nuxt 4+ 官方全栈规范建立目录，具体初始化代码模板请读取 `references/directory-architecture.md`：

```text
my-nuxt-app/
├── app/                         # 前端应用层（Vue 3 + Nuxt UI）
│   ├── assets/css/main.css      # Tailwind CSS v4 + @nuxt/ui 入口样式
│   ├── components/              # 自动导入 UI 组件（LanguageSwitcher, ColorModeButton 等）
│   ├── composables/             # 自动导入组合式函数（useAppSeo 等）
│   ├── layouts/default.vue      # 公共布局壳（导航栏、主体插槽、页脚）
│   ├── middleware/              # 路由中间件（权限拦截、埋点等）
│   ├── pages/                   # 文件系统路由（index.vue, about.vue）
│   ├── plugins/                 # 客户端/服务端插件
│   ├── stores/                  # Pinia 状态仓库（app.ts）
│   ├── types/                   # 前端专用 TypeScript 类型
│   ├── utils/                   # 前端纯工具函数
│   ├── app.config.ts            # 响应式主题色与品牌配置
│   ├── app.vue                  # 根组件（<UApp :locale="uiLocale">、全局 SEO 与 Schema.org）
│   └── error.vue                # 全局错误兜底页
├── i18n/                        # 国际化配置（@nuxtjs/i18n v10+）
│   ├── i18n.config.ts           # vue-i18n 运行时选项
│   └── locales/
│       ├── en.json              # 英文语言包
│       └── zh-CN.json           # 简体中文语言包
├── server/                      # Nitro 全栈后端层
│   ├── api/                     # REST/JSON 接口（health.get.ts, demo/echo.post.ts）
│   ├── middleware/              # 服务端全局中间件（日志、安全响应头、鉴权注入）
│   ├── plugins/                 # Nitro 生命周期插件
│   ├── routes/                  # 非 /api 前缀的服务端路由
│   ├── types/                   # 后端专用类型
│   └── utils/                   # 后端自动导入工具函数（数据库连接、统一响应等）
├── shared/                      # 前后端同构共享层（app/ 与 server/ 均可自动导入）
│   ├── types/                   # 共享接口 DTO 与领域类型
│   └── utils/                   # 共享 Zod 校验规则、常量与格式化函数
├── public/                      # 静态资源目录（直接映射到根路径 /，如 favicon.ico）
├── .env.example                 # 环境变量模板（提交到 Git）
├── .env                         # 本地环境变量（已加入 .gitignore，勿提交密钥）
├── .gitignore
├── .node-version
├── .npmrc
├── eslint.config.mjs
├── nuxt.config.ts
├── package.json
└── tsconfig.json
```

---

### 第五步：配置 `nuxt.config.ts`、`.env`、国际化、SEO 与样式

读取 `references/nuxt-config-and-env.md` 并写入以下核心配置文件：
1. `nuxt.config.ts`：完整配置 `modules`、`css`、`runtimeConfig`、`i18n`、`site`、`robots`、`sitemap`、`icon.serverBundle`、`linkChecker` 与 `routeRules`。
   - 将 `compatibilityDate` 设为当天日期（`YYYY-MM-DD`）。
   - 使用 `/zh-CN` 等 BCP-47 地区前缀时，保留 `linkChecker.skipInspections: ["no-uppercase-chars"]` 避免构建期大量大写路径误报。
   - 在 `routeRules` 中为 `/api/**` 添加 `X-Robots-Tag: noindex, nofollow`，防止搜索引擎收录后端接口。
2. `.env.example` 与本地 `.env`：严格区分公开变量（`NUXT_PUBLIC_*`）与仅服务端可见密钥（`NUXT_*`）。
3. `app/assets/css/main.css`：写入 Tailwind CSS v4 与 Nuxt UI v4 样式入口。
4. `app/app.config.ts`：配置 Nuxt UI 主题主色、中性色与品牌信息。
5. `i18n/i18n.config.ts` 及中英文语言包 `en.json` / `zh-CN.json`。
6. `app/app.vue`：联动 `<UApp :locale="uiLocale">` 与 `useI18n()`，注入 `useLocaleHead`、`useSeoMeta` 与 `useSchemaOrg`。
7. `tsconfig.json`（Nuxt 4 项目引用）与 `eslint.config.mjs`。

---

### 第六步：开箱验证与交付说明

全部文件生成完成后，务必依次执行以下命令验证项目真正开箱可用：

```bash
pnpm postinstall        # 执行 nuxt prepare 生成 .nuxt/ 类型与 tsconfig 引用
pnpm typecheck          # 执行 nuxt typecheck (vue-tsc) 检查类型
pnpm lint               # 执行 ESLint 规范检查
pnpm build              # 验证生产环境 SSR + Nitro 服务端构建通过
```

如用户需要联调验证，可启动 `pnpm dev` 并验证 `/`、`/zh-CN` 与 `/api/health` 响应正常。交付时清晰汇总：
- 已安装的 Node、npm、pnpm 及 Nuxt / Nuxt UI / i18n / SEO / Pinia 实际版本
- 生成的目录结构
- 下一步业务开发入口（`app/pages/` 新增页面、`server/api/` 新增后端接口、`shared/` 共享类型校验）及常用命令。

---

## 按需查阅的参考文档（Progressive Disclosure）

执行到对应阶段或遇到扩展需求时，再按需读取以下文件：

- **`references/nuxt-config-and-env.md`** — `nuxt.config.ts`、`app.config.ts`、`.env.example`、`tsconfig.json`、`eslint.config.mjs`、`main.css` 与 `i18n/` 完整模板（第五步读取）。
- **`references/directory-architecture.md`** — `app.vue`、`error.vue`、布局、多语言/暗黑模式组件、Pinia Store、SEO Composable、Nitro API 与 `shared/` 完整示例代码（第四步读取）。
- **`references/optional-modules.md`** — 按需扩展模块清单：认证（`nuxt-auth-utils`）、数据库（`drizzle-orm` + SQLite/Postgres）、表单（UForm + Zod）、内容 CMS（`@nuxt/content`）、图表、AI/MCP（`nuxt-ai-ready` / `@nuxtjs/mcp-toolkit`）及多平台部署预设（Cloudflare / Vercel / Docker）。
- **`references/upgrade-roadmap.md`** — 长期迭代与升级指南：常规版本升级（`pnpm nuxt upgrade`）、平滑演进至 **Nuxt 5**（`future.compatibilityVersion: 5`、Nitro v3、Vite Environment API）及 **Nuxt UI v4 → v5.x** 迁移检查清单。
