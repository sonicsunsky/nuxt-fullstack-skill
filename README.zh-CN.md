# Nuxt Full-Stack Starter Skill（Nuxt 全栈开发脚手架 Skill）

[English](./README.md) | [简体中文](./README.zh-CN.md)

一套开源的**中/英双语 Agent Skill**，提炼自真实生产级 Nuxt 4 全栈网站架构。任何人拉取本仓库或将 `SKILL.md` 发给 AI 编程助手（Claude Code、Antigravity、Cursor、Codex、Windsurf、ChatGPT 等），AI 即可按规范为你一键搭建**开箱即用的 Nuxt 全栈开发环境脚手架**，直接上手开发业务网站。

---

## 核心特性

- **工具链自动检查与升级指引**：涵盖最新版 Node.js LTS（`>=22.12`，推荐 24.x）、最新 `npm` 与最新 `pnpm`（支持 Windows / macOS / Linux）。
- **精简且最新的核心依赖**：仅安装全栈业务网站必备的 `@latest` 依赖，不夹带业务无关的重量级冗余包。
- **开箱即用的国际化与 SEO**：预配置 `@nuxtjs/i18n`（`prefix_except_default` 路由、自动懒加载语言包、与 Nuxt UI `<UApp :locale>` 联动）和 `@nuxtjs/seo`（Sitemap、Robots、Schema.org JSON-LD、断链检查与规范路径）。
- **生产级配置与环境变量分层**：内置完整 `nuxt.config.ts`、`app.config.ts`、`.env.example` 与 `.env`，严格隔离公开变量（`NUXT_PUBLIC_*`）与服务端私有密钥（`NUXT_*`）。
- **清晰的全栈前后端目录规划**：标准 Nuxt 4+ 分层——`app/`（前端）、`server/`（Nitro 后端 API）、`shared/`（前后端同构共享类型与 Zod 校验）、`i18n/`（多语言）。
- **面向未来长期迭代**：内置 Nuxt 4 → **Nuxt 5**（`future.compatibilityVersion: 5`、Nitro v3、Vite Environment API）与 **Nuxt UI v4 → v5.x** 演进升级指南。

---

## 必备核心技术栈（自动安装 `@latest`）

| 分层 | 核心依赖 | 说明 |
| :--- | :--- | :--- |
| **运行工具链** | Node.js LTS（`>=22.12`）、最新 `npm`、最新 `pnpm` | 现代高性能运行时与包管理器 |
| **全栈框架** | `nuxt`、`vue`、`vue-router` | SSR / 混合渲染前端 + Nitro 后端引擎 |
| **UI、样式、图标与主题** | `@nuxt/ui`、`tailwindcss` (v4)、`@iconify-json/lucide` | Reka UI 组件库 + Tailwind CSS v4，内置 `@nuxt/icon`、`@nuxt/fonts` 与 `@nuxtjs/color-mode`（不安装冲突的 `@nuxtjs/tailwindcss`） |
| **图片优化** | `@nuxt/image` | 渐进式图片处理、懒加载与多图床适配 |
| **状态与工具** | `@pinia/nuxt`、`pinia`、`@vueuse/nuxt`、`@vueuse/core` | SSR 类型安全状态管理 + 组合式工具库 |
| **国际化** | `@nuxtjs/i18n` | `prefix_except_default` SEO 友好多语言路由与 Cookie 记忆 |
| **SEO 套件** | `@nuxtjs/seo` | 自动 Sitemap、Robots.txt、Schema.org、站点配置与链接校验 |
| **校验与代码质量** | `zod`、`@nuxt/eslint`、`eslint`、`typescript`、`vue-tsc` | 前后端共享数据校验、ESLint 与严格类型检查 |

> **按需扩展能力**：认证（`nuxt-auth-utils`）、数据库（`drizzle-orm` + SQLite/Postgres/D1）、表单、CMS（`@nuxt/content`）、图表、AI/MCP（`nuxt-ai-ready` / `@nuxtjs/mcp-toolkit`）及 Cloudflare/Vercel/Docker 部署预设均收录在 `references/optional-modules.md`，仅在业务需要时让 AI 按需接入。

---

## 仓库目录结构

```text
nuxt-fullstack-skill/
├── README.md                                  # 英文说明文档
├── README.zh-CN.md                            # 中文说明文档（本文件）
├── CHANGELOG.md                               # 版本迭代日志（跟踪 Nuxt 4 -> 5 等更新）
├── LICENSE                                    # MIT 开源协议
├── scripts/
│   ├── check-toolchain.mjs                    # 跨平台 Node / npm / pnpm 版本检查脚本
│   └── scaffold-nuxt-fullstack.mjs            # 可选的一键全栈脚手架生成脚本
└── skills/
    ├── nuxt-fullstack-starter/                # 英文版 Skill
    │   ├── SKILL.md
    │   ├── references/
    │   │   ├── nuxt-config-and-env.md
    │   │   ├── directory-architecture.md
    │   │   ├── optional-modules.md
    │   │   └── upgrade-roadmap.md
    │   └── scripts/check-toolchain.mjs
    └── nuxt-fullstack-starter-zh/             # 完整中文版 Skill
        ├── SKILL.md
        ├── references/
        │   ├── nuxt-config-and-env.md
        │   ├── directory-architecture.md
        │   ├── optional-modules.md
        │   └── upgrade-roadmap.md
        └── scripts/check-toolchain.mjs
```

---

## 使用说明

### 方式一：通过 Agent Skills CLI 一键安装（推荐）

支持 Claude Code、Cursor、Antigravity、Codex、Windsurf 等兼容 Agent Skills 标准的 AI 工具：

```bash
npx skills add sonicsunsky/nuxt-fullstack-skill
```

### 方式二：克隆仓库手动放入 Skills 目录

```bash
git clone https://github.com/sonicsunsky/nuxt-fullstack-skill.git

# 放入项目级 skills 目录（以中文版为例，英文版同理）
mkdir -p .agents/skills
cp -r nuxt-fullstack-skill/skills/nuxt-fullstack-starter-zh .agents/skills/
```

### 方式三：直接把 Skill 文件发给任意 AI 对话使用

无需安装任何插件，直接将 [`skills/nuxt-fullstack-starter-zh/SKILL.md`](./skills/nuxt-fullstack-starter-zh/SKILL.md)（或英文版 [`SKILL.md`](./skills/nuxt-fullstack-starter/SKILL.md)）作为附件上传或复制给 AI，并发送类似提示词：

> “请严格按照这个 Skill，在 `./my-business-site` 目录帮我搭建一套 Nuxt 全栈开发环境脚手架。站点名 `My Studio`，域名 `https://mystudio.com`，支持中英文 i18n、SEO、Pinia 和 Nuxt UI v4，并在完成后运行 `typecheck`、`lint` 和 `build` 验证通过。”

如果需要同时接入数据库或登录认证，可补充一句：
> “同时参考 `optional-modules.md` 接入 `nuxt-auth-utils` 和 `drizzle-orm`（SQLite）。”

### 方式四：直接运行本地一键脚手架脚本

```bash
# 1. 检查 Node / npm / pnpm 是否为最新版本
node scripts/check-toolchain.mjs

# 2. 生成全栈项目并安装最新核心依赖、运行构建验证
node scripts/scaffold-nuxt-fullstack.mjs \
  --dir ./my-nuxt-app \
  --name "我的 Nuxt 网站" \
  --site-url "https://example.com" \
  --verify
```

---

## 生成的全栈项目目录一览

```text
my-nuxt-app/
├── app/                   # 前端目录（pages, layouts, components, composables, stores, middleware, plugins, assets）
├── i18n/                  # i18n.config.ts + locales/en.json + locales/zh-CN.json
├── server/                # Nitro 后端目录（api/, middleware/, plugins/, routes/, utils/, types/）
├── shared/                # 前后端同构共享层（types/, utils/ —— 自动被 app/ 与 server/ 导入）
├── public/                # 静态资源目录
├── nuxt.config.ts         # 完整 i18n、SEO、Nuxt UI、Lucide 本地图标包、runtimeConfig 与 routeRules
├── .env.example & .env    # 严格区分 NUXT_PUBLIC_* 与服务端私有 NUXT_* 环境变量
└── tsconfig.json          # Nuxt 4 多目标 TypeScript 项目引用配置
```

---

## 后续更新与大版本迭代（Nuxt 5 / Nuxt UI v5.x）

- 本 Skill 安装命令始终使用 `@latest`，天然获取最新稳定版本。
- 内置 [`upgrade-roadmap.md`](./skills/nuxt-fullstack-starter-zh/references/upgrade-roadmap.md)，涵盖：
  - 日常 `pnpm nuxt upgrade` 与 `pnpm outdated` 升级流程
  - 开启 `future.compatibilityVersion: 5` 提前兼容 **Nuxt 5**（Nitro v3、Vite Environment API、大小写敏感路由、`typedPages` 等）
  - **Nuxt UI v4 → v5.x** 迁移核对清单

欢迎提交 Issue 或 PR 共同维护这份 Nuxt 全栈 Skill！

---

## 开源协议

[MIT License](./LICENSE) © sonicsunsky
