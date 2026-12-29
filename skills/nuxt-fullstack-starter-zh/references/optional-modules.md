# 按需扩展模块清单（仅在业务需要时安装）

核心脚手架默认保持轻量精简。当业务需要认证、数据库、CMS、图表或 AI 能力时，再按下方方案使用 `@latest` 扩展接入。

## 1. 用户认证与会话（`nuxt-auth-utils`）

适合轻量 OAuth（GitHub、Google 等）与加密 Cookie 会话，同时兼容 Node 与边缘运行时（Cloudflare Workers / Vercel）：

```bash
pnpm add nuxt-auth-utils@latest
```

在 `nuxt.config.ts` 的 `modules` 中加入 `"nuxt-auth-utils"`，在 `.env` 配置至少 32 位的 `NUXT_SESSION_PASSWORD`，然后在 `server/api/auth/` 下新增登录回调接口。

- 其他可选方案：`@clerk/nuxt`、`@sidebase/nuxt-auth`、`@logto/nuxt`。

---

## 2. 数据库与 ORM（`drizzle-orm`）

支持 SQLite、LibSQL/Turso、PostgreSQL、MySQL 与 Cloudflare D1 的全类型安全 ORM：

```bash
pnpm add drizzle-orm@latest
pnpm add -D drizzle-kit@latest
```

推荐目录规划：
- `server/db/schema.ts` — 表结构定义
- `server/db/index.ts` — 数据库连接工厂
- `server/db/migrations/` — 自动生成的 SQL 迁移文件
- `drizzle.config.ts` — Drizzle Kit 配置

如果部署在 Cloudflare 且希望统一使用 D1 / KV / Blob，可搭配 `@nuxthub/core@latest`。

---

## 3. 表单校验

`@nuxt/ui` v4 内置的 `<UForm>` **原生支持 Standard Schema**，可直接传入 `zod` Schema（`<UForm :schema="myZodSchema" :state="state">`），常规业务无需额外安装表单库。

如涉及超复杂动态表单生态，可按需添加 `@vee-validate/nuxt@latest` 或 `@regle/nuxt@latest`。

---

## 4. 内容管理 / 博客 / 文档站（`@nuxt/content`）

基于 Markdown / YAML / JSON 文件的零数据库 CMS：

```bash
pnpm add @nuxt/content@latest
```

---

## 5. 数据可视化

- 轻量级 Vue 图表：`nuxt-charts@latest`
- 企业级图表 / 大屏：`nuxt-echarts@latest`

---

## 6. AI 与 Agent 可发现性

- 自动生成 `llms.txt` 与 AI 检索友好元信息：`nuxt-ai-ready@latest` 或 `nuxt-llms@latest`
- 在 Nitro 服务端内置 MCP Server：`@nuxtjs/mcp-toolkit@latest`
- 流式 AI 对话与调用：`ai@latest` + 对应模型 Provider（如 `@ai-sdk/google@latest`、`@ai-sdk/openai@latest`）

---

## 7. 多平台部署预设

Nitro 引擎无厂商锁定，一套代码支持多平台部署：

| 部署目标 | 构建命令 / 预设 | 注意事项 |
| :--- | :--- | :--- |
| **Node.js / Docker** | `pnpm build`（默认 `node-server`） | 使用 `node .output/server/index.mjs` 启动 |
| **Cloudflare Pages / Workers** | `nuxt build --preset cloudflare-pages`（或 `cloudflare-module`） | 保持服务端包精简，Lucide 图标本地打包不走外链 |
| **Vercel** | 自动识别（`vercel`） | 原生支持 ISR 与 Serverless / Edge 函数 |
| **纯静态站点（SSG）** | `pnpm generate` | 自动预渲染公开路由与多语言路由 |
