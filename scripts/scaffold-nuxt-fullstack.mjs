#!/usr/bin/env node
/**
 * Deterministic Nuxt 4+ Full-Stack Starter Scaffolder
 *
 * Usage:
 *   node scripts/scaffold-nuxt-fullstack.mjs --dir ./my-nuxt-app --name "My Nuxt App" --site-url https://example.com
 *   node scripts/scaffold-nuxt-fullstack.mjs --dir ./my-nuxt-app --no-install
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";

function parseArgs(argv) {
  const args = {
    dir: "my-nuxt-app",
    name: "My Nuxt App",
    siteUrl: "http://localhost:3000",
    install: true,
    verify: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--dir" && argv[i + 1]) args.dir = argv[++i];
    else if (token === "--name" && argv[i + 1]) args.name = argv[++i];
    else if (token === "--site-url" && argv[i + 1]) args.siteUrl = argv[++i];
    else if (token === "--no-install") args.install = false;
    else if (token === "--verify") args.verify = true;
    else if (token === "--help" || token === "-h") {
      console.log(
        "Usage: node scaffold-nuxt-fullstack.mjs [--dir <path>] [--name <Site Name>] [--site-url <url>] [--no-install] [--verify]",
      );
      process.exit(0);
    }
  }
  return args;
}

function getVersion(cmd, fallback) {
  try {
    return execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
      .trim()
      .replace(/^v/, "");
  } catch {
    return fallback;
  }
}

function writeOut(rootDir, relPath, content) {
  const fullPath = resolve(rootDir, relPath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, content, "utf8");
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const targetDir = resolve(process.cwd(), opts.dir);
  const pkgName = basename(targetDir)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "") || "my-nuxt-app";
  const today = new Date().toISOString().slice(0, 10);
  const nodeVersion = getVersion("node -v", "24.0.0");
  const pnpmVersion = getVersion("pnpm -v", "12.0.0");
  const pnpmMajor = Number(pnpmVersion.split(".")[0]) || 12;

  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }

  // Create empty convention directories with .gitkeep where needed
  const emptyDirs = [
    "app/middleware",
    "app/plugins",
    "app/types",
    "app/utils",
    "server/middleware",
    "server/plugins",
    "server/routes",
    "server/types",
    "server/utils",
    "public/images",
  ];
  for (const d of emptyDirs) {
    writeOut(targetDir, `${d}/.gitkeep`, "");
  }

  // package.json
  const pkg = {
    name: pkgName,
    type: "module",
    private: true,
    packageManager: `pnpm@${pnpmVersion}`,
    engines: {
      node: `>=22.12.0`,
      pnpm: `>=${pnpmMajor}.0.0 <${pnpmMajor + 1}`,
    },
    scripts: {
      dev: "nuxt dev",
      build: "nuxt build",
      generate: "nuxt generate",
      preview: "nuxt preview",
      postinstall: "nuxt prepare",
      typecheck: "nuxt typecheck",
      lint: "eslint .",
      "lint:fix": "eslint . --fix",
      "upgrade:nuxt": "nuxt upgrade",
    },
    dependencies: {},
    devDependencies: {},
  };
  writeOut(targetDir, "package.json", `${JSON.stringify(pkg, null, 2)}\n`);
  writeOut(targetDir, ".node-version", `${nodeVersion}\n`);
  writeOut(targetDir, ".npmrc", "shamefully-hoist=true\n");
  writeOut(
    targetDir,
    "pnpm-workspace.yaml",
    `# Allow trusted Nuxt build/native postinstall scripts in pnpm v10+/v12+
allowBuilds:
  "@parcel/watcher": true
  esbuild: true
  sharp: true
  unrs-resolver: true
  vue-demi: true
`,
  );

  const envContent = `# ==============================================================================
# Public Configuration (exposed to client via runtimeConfig.public)
# ==============================================================================
NUXT_PUBLIC_SITE_URL=${opts.siteUrl}
NUXT_PUBLIC_SITE_NAME=${opts.name}
NUXT_PUBLIC_DEFAULT_OG_IMAGE=/images/og-cover.png

# ==============================================================================
# Server-Only Secrets (available ONLY inside server/ via useRuntimeConfig())
# ==============================================================================
NUXT_API_SECRET=replace-with-local-dev-secret
`;
  writeOut(targetDir, ".env.example", envContent);
  writeOut(targetDir, ".env", envContent);

  writeOut(
    targetDir,
    ".gitignore",
    `.nuxt
.output
.nitro
.cache
.data
dist
node_modules
.env
.env.*
!.env.example
*.log
.DS_Store
Thumbs.db
`,
  );

  writeOut(
    targetDir,
    "tsconfig.json",
    `{
  "files": [],
  "references": [
    { "path": "./.nuxt/tsconfig.app.json" },
    { "path": "./.nuxt/tsconfig.server.json" },
    { "path": "./.nuxt/tsconfig.shared.json" },
    { "path": "./.nuxt/tsconfig.node.json" }
  ]
}
`,
  );

  writeOut(
    targetDir,
    "eslint.config.mjs",
    `// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  rules: {
    "vue/multi-word-component-names": "off",
  },
});
`,
  );

  writeOut(
    targetDir,
    "nuxt.config.ts",
    `// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "${today}",

  devtools: { enabled: true },

  experimental: {
    asyncContext: true,
  },

  runtimeConfig: {
    apiSecret: "",
    public: {
      siteUrl: "${opts.siteUrl}",
      siteName: "${opts.name}",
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

  icon: {
    serverBundle: {
      collections: ["lucide"],
    },
  },

  i18n: {
    strategy: "prefix_except_default",
    defaultLocale: "en",
    langDir: "locales",
    vueI18n: "./i18n.config.ts",
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || "${opts.siteUrl}",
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

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || "${opts.siteUrl}",
    name: process.env.NUXT_PUBLIC_SITE_NAME || "${opts.name}",
    trailingSlash: false,
  },

  robots: {
    groups: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*"],
      },
    ],
  },

  sitemap: {
    autoI18n: true,
    exclude: ["/api/**"],
  },

  linkChecker: {
    skipInspections: ["no-uppercase-chars"],
  },

  ogImage: {
    enabled: false,
  },

  seo: {
    automaticTwitterTags: true,
  },

  routeRules: {
    "/api/**": {
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    },
  },

  nitro: {
    minify: true,
  },
});
`,
  );

  writeOut(
    targetDir,
    "app/assets/css/main.css",
    `@import "tailwindcss";
@import "@nuxt/ui";

@theme {
  --font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

body {
  @apply bg-default text-default antialiased transition-colors duration-200;
}
`,
  );

  writeOut(
    targetDir,
    "app/app.config.ts",
    `export default defineAppConfig({
  ui: {
    colors: {
      primary: "emerald",
      neutral: "slate",
    },
  },
  brand: {
    name: "${opts.name}",
    github: "",
  },
});
`,
  );

  writeOut(
    targetDir,
    "i18n/i18n.config.ts",
    `export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: "en",
}));
`,
  );

  writeOut(
    targetDir,
    "i18n/locales/en.json",
    `${JSON.stringify(
      {
        app: {
          title: opts.name,
          description:
            "Full-stack Nuxt 4 web application with Nuxt UI, Pinia, i18n, and SEO.",
          tagline: "Production-ready Nuxt full-stack starter",
        },
        nav: {
          home: "Home",
          about: "About",
        },
        home: {
          heroTitle: "Build Your Full-Stack App Faster",
          heroDesc:
            "Nuxt 4, Nuxt UI v4, Tailwind CSS v4, Pinia, VueUse, i18n, SEO, and Nitro API routes wired and ready.",
          counterLabel: "Pinia State Counter",
          increment: "Increment",
          apiTitle: "Full-Stack API Check",
          apiButton: "Ping /api/health",
          apiStatus: "Server Status",
        },
        about: {
          title: "About",
          description:
            "Learn more about this Nuxt full-stack starter architecture.",
        },
        common: {
          somethingWentWrong: "Something went wrong.",
          goBackHome: "Back to Home",
          toggleTheme: "Toggle color mode",
          switchLanguage: "Switch language",
        },
      },
      null,
      2,
    )}\n`,
  );

  writeOut(
    targetDir,
    "i18n/locales/zh-CN.json",
    `${JSON.stringify(
      {
        app: {
          title: opts.name,
          description:
            "基于 Nuxt 4、Nuxt UI、Pinia、i18n 与 SEO 的全栈应用脚手架。",
          tagline: "开箱即用的 Nuxt 全栈开发脚手架",
        },
        nav: {
          home: "首页",
          about: "关于",
        },
        home: {
          heroTitle: "更快构建你的全栈业务网站",
          heroDesc:
            "已预配置 Nuxt 4、Nuxt UI v4、Tailwind CSS v4、Pinia、VueUse、国际化、SEO 与 Nitro 后端接口。",
          counterLabel: "Pinia 状态管理示例",
          increment: "点击 +1",
          apiTitle: "全栈接口连通性测试",
          apiButton: "请求 /api/health",
          apiStatus: "服务端状态",
        },
        about: {
          title: "关于我们",
          description: "了解当前 Nuxt 全栈脚手架的目录规划与核心架构。",
        },
        common: {
          somethingWentWrong: "页面出现了一些问题。",
          goBackHome: "返回首页",
          toggleTheme: "切换明暗主题",
          switchLanguage: "切换语言",
        },
      },
      null,
      2,
    )}\n`,
  );

  writeOut(
    targetDir,
    "app/app.vue",
    `<script setup lang="ts">
import { en, zh_cn } from "@nuxt/ui/locale";

const { locale, t } = useI18n();
const siteConfig = useSiteConfig();
const config = useRuntimeConfig();

const localeMap: Record<string, typeof en> = {
  en,
  "zh-CN": zh_cn,
};

const uiLocale = computed(() => localeMap[locale.value] || en);

const localeHead = useLocaleHead({
  dir: true,
  seo: true,
});

const siteTitle = computed(() => t("app.title", siteConfig.name || "${opts.name}"));
const siteDescription = computed(() => t("app.description"));
const ogImage = computed(() => {
  const base = (siteConfig.url || config.public.siteUrl || "").replace(/\\/$/, "");
  const path = config.public.defaultOgImage || "/images/og-cover.png";
  return path.startsWith("http") ? path : \`\${base}\${path}\`;
});

useHead(() => ({
  titleTemplate: (chunk) => (chunk ? \`\${chunk} - \${siteTitle.value}\` : siteTitle.value),
  htmlAttrs: localeHead.value.htmlAttrs,
  link: [
    { rel: "icon", href: "/favicon.ico" },
    ...(localeHead.value.link || []),
  ],
  meta: [...(localeHead.value.meta || [])],
}));

useSeoMeta({
  title: siteTitle,
  description: siteDescription,
  ogTitle: siteTitle,
  ogDescription: siteDescription,
  ogImage,
  twitterCard: "summary_large_image",
  twitterImage: ogImage,
});

useSchemaOrg([
  defineWebSite({
    name: siteTitle,
    description: siteDescription,
  }),
]);
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
`,
  );

  writeOut(
    targetDir,
    "app/error.vue",
    `<script setup lang="ts">
import type { NuxtError } from "#app";

defineProps<{
  error: NuxtError;
}>();

const localePath = useLocalePath();
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-default text-default">
    <p class="text-sm font-semibold text-primary mb-2">
      {{ error?.statusCode || 500 }}
    </p>
    <h1 class="text-3xl font-bold mb-4">
      {{ error?.statusMessage || $t("common.somethingWentWrong") }}
    </h1>
    <UButton :to="localePath('/')" icon="i-lucide-arrow-left" size="lg">
      {{ $t("common.goBackHome") }}
    </UButton>
  </div>
</template>
`,
  );

  writeOut(
    targetDir,
    "app/components/LanguageSwitcher.vue",
    `<script setup lang="ts">
const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const items = computed(() =>
  locales.value.map((item) => {
    const code = typeof item === "string" ? item : item.code;
    const label = typeof item === "string" ? item : item.name || item.code;
    return {
      label,
      to: switchLocalePath(code),
      active: locale.value === code,
    };
  }),
);
</script>

<template>
  <UDropdownMenu :items="[items]">
    <UButton
      icon="i-lucide-languages"
      color="neutral"
      variant="ghost"
      :aria-label="$t('common.switchLanguage')"
    />
  </UDropdownMenu>
</template>
`,
  );

  writeOut(
    targetDir,
    "app/components/ColorModeButton.vue",
    `<script setup lang="ts">
const colorMode = useColorMode();
const isDark = computed({
  get: () => colorMode.value === "dark",
  set: (dark: boolean) => {
    colorMode.preference = dark ? "dark" : "light";
  },
});
</script>

<template>
  <ClientOnly>
    <UButton
      :icon="isDark ? 'i-lucide-moon' : 'i-lucide-sun'"
      color="neutral"
      variant="ghost"
      :aria-label="$t('common.toggleTheme')"
      @click="isDark = !isDark"
    />
    <template #fallback>
      <div class="size-8" />
    </template>
  </ClientOnly>
</template>
`,
  );

  writeOut(
    targetDir,
    "app/layouts/default.vue",
    `<script setup lang="ts">
const localePath = useLocalePath();
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b border-default bg-default/80 backdrop-blur sticky top-0 z-40">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-2 font-bold text-lg">
          <UIcon name="i-lucide-layers" class="size-5 text-primary" />
          <span>{{ $t("app.title") }}</span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-6 text-sm font-medium">
          <NuxtLink :to="localePath('/')" class="hover:text-primary transition-colors">
            {{ $t("nav.home") }}
          </NuxtLink>
          <NuxtLink :to="localePath('/about')" class="hover:text-primary transition-colors">
            {{ $t("nav.about") }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-1">
          <LanguageSwitcher />
          <ColorModeButton />
        </div>
      </div>
    </header>

    <main class="flex-1 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <slot />
    </main>

    <footer class="border-t border-default py-6 text-center text-sm text-muted">
      © {{ new Date().getFullYear() }} {{ $t("app.title") }}
    </footer>
  </div>
</template>
`,
  );

  writeOut(
    targetDir,
    "app/stores/app.ts",
    `import { defineStore } from "pinia";

export const useAppStore = defineStore("app", () => {
  const count = ref(0);

  function increment() {
    count.value += 1;
  }

  return {
    count,
    increment,
  };
});
`,
  );

  writeOut(
    targetDir,
    "app/composables/useAppSeo.ts",
    `export interface PageSeoOptions {
  title: MaybeRefOrGetter<string>;
  description: MaybeRefOrGetter<string>;
  noindex?: boolean;
}

export function useAppSeo(options: PageSeoOptions) {
  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    robots: options.noindex ? "noindex, nofollow" : "index, follow",
  });
}
`,
  );

  writeOut(
    targetDir,
    "app/pages/index.vue",
    `<script setup lang="ts">
const { t } = useI18n();
const appStore = useAppStore();

useAppSeo({
  title: () => t("nav.home"),
  description: () => t("app.description"),
});

const { data: health, refresh, status } = await useFetch<HealthResponse>("/api/health");
</script>

<template>
  <div class="space-y-8">
    <section class="text-center space-y-4 py-8">
      <UBadge color="primary" variant="subtle">
        {{ $t("app.tagline") }}
      </UBadge>
      <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">
        {{ $t("home.heroTitle") }}
      </h1>
      <p class="mx-auto max-w-2xl text-lg text-muted">
        {{ $t("home.heroDesc") }}
      </p>
    </section>

    <div class="grid gap-6 md:grid-cols-2">
      <UCard>
        <template #header>
          <div class="flex items-center gap-2 font-semibold">
            <UIcon name="i-lucide-database" class="text-primary" />
            <span>{{ $t("home.counterLabel") }}</span>
          </div>
        </template>
        <div class="flex items-center justify-between">
          <span class="text-3xl font-bold tabular-nums">{{ appStore.count }}</span>
          <UButton icon="i-lucide-plus" @click="appStore.increment">
            {{ $t("home.increment") }}
          </UButton>
        </div>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex items-center gap-2 font-semibold">
            <UIcon name="i-lucide-server" class="text-primary" />
            <span>{{ $t("home.apiTitle") }}</span>
          </div>
        </template>
        <div class="flex items-center justify-between gap-4">
          <div class="text-sm">
            <p class="text-muted">{{ $t("home.apiStatus") }}</p>
            <p class="font-mono font-medium">
              {{ health?.status ?? "unknown" }} · {{ health?.timestamp }}
            </p>
          </div>
          <UButton
            icon="i-lucide-refresh-cw"
            color="neutral"
            variant="outline"
            :loading="status === 'pending'"
            @click="refresh()"
          >
            {{ $t("home.apiButton") }}
          </UButton>
        </div>
      </UCard>
    </div>
  </div>
</template>
`,
  );

  writeOut(
    targetDir,
    "app/pages/about.vue",
    `<script setup lang="ts">
const { t } = useI18n();

useAppSeo({
  title: () => t("about.title"),
  description: () => t("about.description"),
});
</script>

<template>
  <section class="space-y-4 max-w-3xl">
    <h1 class="text-3xl font-bold">{{ $t("about.title") }}</h1>
    <p class="text-muted leading-relaxed">{{ $t("about.description") }}</p>
  </section>
</template>
`,
  );

  writeOut(
    targetDir,
    "shared/types/api.ts",
    `export interface HealthResponse {
  status: "ok";
  timestamp: string;
  env: string;
}

export interface ApiErrorPayload {
  statusCode: number;
  message: string;
}
`,
  );

  writeOut(
    targetDir,
    "shared/utils/schemas.ts",
    `import { z } from "zod";

export const echoPayloadSchema = z.object({
  message: z.string().trim().min(1).max(500),
});

export type EchoPayload = z.infer<typeof echoPayloadSchema>;
`,
  );

  writeOut(
    targetDir,
    "server/api/health.get.ts",
    `import type { HealthResponse } from "~~/shared/types/api";

export default defineEventHandler((event): HealthResponse => {
  setHeader(event, "Cache-Control", "no-store");
  return {
    status: "ok",
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || "development",
  };
});
`,
  );

  writeOut(
    targetDir,
    "server/api/demo/echo.post.ts",
    `import { echoPayloadSchema } from "~~/shared/utils/schemas";

export default defineEventHandler(async (event) => {
  const result = await readValidatedBody(event, (body) =>
    echoPayloadSchema.safeParse(body),
  );

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid request payload",
      data: result.error.flatten(),
    });
  }

  return {
    echo: result.data.message,
    receivedAt: new Date().toISOString(),
  };
});
`,
  );

  console.log(`Scaffolded Nuxt full-stack starter at: ${targetDir}`);

  if (opts.install) {
    const runtimeDeps = [
      "nuxt@latest",
      "vue@latest",
      "vue-router@latest",
      "@nuxt/ui@latest",
      "@nuxt/image@latest",
      "@pinia/nuxt@latest",
      "pinia@latest",
      "@vueuse/nuxt@latest",
      "@vueuse/core@latest",
      "@nuxtjs/i18n@latest",
      "@nuxtjs/seo@latest",
      "zod@latest",
    ];
    const devDeps = [
      "tailwindcss@latest",
      "@iconify-json/lucide@latest",
      "@nuxt/eslint@latest",
      "eslint@latest",
      "@types/node@latest",
      "typescript@^6",
      "vue-tsc@latest",
    ];

    console.log("\nInstalling latest core runtime dependencies...");
    execSync(`pnpm add ${runtimeDeps.join(" ")}`, {
      cwd: targetDir,
      stdio: "inherit",
    });

    console.log("\nInstalling latest core dev dependencies...");
    execSync(`pnpm add -D ${devDeps.join(" ")}`, {
      cwd: targetDir,
      stdio: "inherit",
    });

    if (opts.verify) {
      console.log("\nVerifying typecheck, lint, and production build...");
      execSync("pnpm typecheck", { cwd: targetDir, stdio: "inherit" });
      execSync("pnpm lint", { cwd: targetDir, stdio: "inherit" });
      execSync("pnpm build", { cwd: targetDir, stdio: "inherit" });
    }
  } else {
    console.log("\nSkipped dependency installation (--no-install).");
  }

  console.log("\nDone! Next steps:");
  console.log(`  cd ${opts.dir}`);
  if (!opts.install) console.log("  pnpm install");
  console.log("  pnpm dev");
}

main();
