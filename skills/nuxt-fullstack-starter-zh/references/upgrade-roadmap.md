# 后续升级与演进路线图（Nuxt 4 → Nuxt 5 & Nuxt UI v4 → v5）

本 Skill 面向长期演进设计，支持从 Nuxt 4.x / Nuxt UI v4.x 平滑升级至 Nuxt 5 与 Nuxt UI v5.x。

---

## 1. 日常小版本升级（Nuxt 4.x 与生态模块）

### 升级 Nuxt 核心
使用官方升级命令：

```bash
pnpm nuxt upgrade
```

### 升级核心模块依赖
先检查过期依赖，再交互式升级：

```bash
pnpm outdated
pnpm update --interactive --latest
```

每次升级完成后：
1. 核对官方 Release Notes 确认无破坏性默认项变更后，再更新 `nuxt.config.ts` 中的 `compatibilityDate`。
2. 运行全套校验确认无回归：
   ```bash
   pnpm postinstall && pnpm typecheck && pnpm lint && pnpm build
   ```

---

## 2. 平滑演进与迁移至 Nuxt 5

从 Nuxt 4.2+ 起，可在 `nuxt.config.ts` 中开启 `future.compatibilityVersion: 5` 提前适配 Nuxt 5 默认行为：

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 5,
  },
});
```

### Nuxt 5 重点破坏性变更检查清单

1. **Vite Environment API（`experimental.viteEnvironmentApi`）**：
   - 默认启用；自定义 Vite 插件需遵循 Environment API，避免依赖旧版 client/server 分离假设。
2. **大小写敏感路由**：
   - 页面路由严格匹配 URL 大小写（与 Nitro 一致）：`/About` 不再匹配 `app/pages/about.vue`。请保持所有页面文件名与路由链接全小写。
3. **类型安全页面与静态路由前置 404**：
   - `experimental.typedPages` 与静态路由匹配成为默认行为，确保所有 `<NuxtLink>` 路径合法且类型安全。
4. **`navigateTo` 安全与提前返回增强**：
   - `navigateTo(url, { open })` 默认添加 `noopener`，打开外部绝对链接时必须显式传入 `external: true`。
   - 路由中间件内调用 `navigateTo` 重定向后将直接终止后续中间件执行。
5. **Head 与 SEO 组合式函数精简**：
   - `useServerHead`、`useServerHeadSafe`、`useServerSeoMeta` 不再自动导入；统一使用 `useHead` 与 `useSeoMeta`（基于 Unhead v3+，默认启用 Capo 排序）。
6. **Nitro v3 与 `nuxt/server`（h3 v2）**：
   - Nitro v3 调整了部分路由规则与 `h3` 底层 API。后端代码应尽量使用标准顶层工具（`defineEventHandler`、`getQuery`、`readValidatedBody`、`createError`、`setHeader`），避免耦合 `h3` v1 私有内部实现。
7. **状态重置与服务端错误边界**：
   - `clearNuxtState` 将状态重置为 `useState` 初始值而非 `undefined`。
   - `<NuxtErrorBoundary>` 自动捕获默认插槽在 SSR 阶段抛出的错误。
8. **Component Islands v2 与 `<ClientOnly>` 占位符**：
   - `<ClientOnly>` 在 SSR 阶段使用注释节点而非 `<div>` 占位，避免编写依赖外层 `<div>` 占位符的 CSS 选择器。
9. **CSS 构建默认项**：
   - PostCSS 的 `autoprefixer`、`cssnano` 与开发态 CSS sourcemap 默认关闭（Tailwind CSS v4 已通过 Lightning CSS 自动处理浏览器前缀）。

---

## 3. 升级至 Nuxt UI v5.x

当 `@nuxt/ui` 发布 v5.x 正式版时：
1. 查看官方文档 `https://ui.nuxt.com` 升级说明，重点核对：
   - 配套 Tailwind CSS 版本要求
   - `app/assets/css/main.css` 与 `app/app.config.ts` 中的主题 Token 变化
   - 核心组件属性或插槽调整（如 `UApp`、`UDropdownMenu`、`UModal`、`UForm`）
2. 如有官方 codemod 优先运行，随后更新并验证：
   ```bash
   pnpm add @nuxt/ui@latest
   pnpm postinstall && pnpm typecheck && pnpm build
   ```
3. 核对 `@nuxt/icon`、`@nuxt/fonts` 与 `@nuxtjs/color-mode` 是否仍由 `@nuxt/ui` 内置，避免重复安装。

---

## 4. 维护与迭代本 Skill 仓库

当 Nuxt 5.0 或 Nuxt UI 5.0 等大版本正式发布时，按以下流程更新本仓库：
1. 同步更新以下文件中的配置模板与版本说明：
   - `skills/nuxt-fullstack-starter/SKILL.md` 及 `references/`
   - `skills/nuxt-fullstack-starter-zh/SKILL.md` 及 `references/`
   - `scripts/scaffold-nuxt-fullstack.mjs`
2. 运行脚手架脚本在临时目录生成新项目，执行 `pnpm typecheck && pnpm build` 冒烟测试确保全绿。
3. 在 `CHANGELOG.md` 记录变更并打 GitHub Release Tag（如 `v1.1.0` / `v2.0.0`）。
