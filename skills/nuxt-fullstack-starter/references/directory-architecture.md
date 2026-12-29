# Full-Stack Directory Architecture & Starter Templates

This blueprint follows Nuxt 4+'s official separation between frontend (`app/`), backend (`server/`), and isomorphic shared code (`shared/`).

## Directory Responsibilities

| Directory | Runtime | Auto-Imported? | Purpose |
| :--- | :--- | :--- | :--- |
| `app/pages/` | Client + SSR | File-based routing | Route views (`index.vue`, `about.vue`, `[slug].vue`) |
| `app/layouts/` | Client + SSR | Yes | Shared page shells (`default.vue`, `auth.vue`, `dashboard.vue`) |
| `app/components/` | Client + SSR | Yes | Reusable UI components (prefix with `Lazy` for code-split loading) |
| `app/composables/` | Client + SSR | Yes | Stateful Vue composables (`use*.ts`) |
| `app/stores/` | Client + SSR | Yes (`@pinia/nuxt`) | Pinia stores (`defineStore`) |
| `app/middleware/` | Client + SSR | By filename | Route guards (`*.global.ts` or named middleware) |
| `app/plugins/` | Client / Server | Yes | Vue plugins & lifecycle hooks (`*.client.ts`, `*.server.ts`) |
| `app/utils/` | Client + SSR | Yes | Frontend-only pure helpers |
| `server/api/` | Nitro Server | Route `/api/*` | REST/JSON API endpoints (`*.get.ts`, `*.post.ts`, `*.put.ts`, `*.delete.ts`) |
| `server/middleware/` | Nitro Server | Every request | Auth context injection, request logging, CORS/security headers |
| `server/utils/` | Nitro Server | Yes (server only) | DB clients, response helpers, validation wrappers |
| `shared/utils/` | Both `app/` & `server/` | Yes (Nuxt 4+) | Zod schemas, domain constants, shared formatters |
| `shared/types/` | Both `app/` & `server/` | Yes (Nuxt 4+) | Request/Response DTOs and domain interfaces |
| `i18n/locales/` | Client + SSR | Configured in `nuxt.config.ts` | Translation JSON files (`en.json`, `zh-CN.json`) |

---

## Starter File Templates

### 1. `app/app.vue`

Connects Nuxt UI's `<UApp>` locale to `@nuxtjs/i18n`, sets canonical/hreflang tags via `useLocaleHead`, and provides global SEO & Schema.org defaults:

```vue
<script setup lang="ts">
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

const siteTitle = computed(() => t("app.title", siteConfig.name || "My Nuxt App"));
const siteDescription = computed(() => t("app.description"));
const ogImage = computed(() => {
  const base = (siteConfig.url || config.public.siteUrl || "").replace(/\/$/, "");
  const path = config.public.defaultOgImage || "/images/og-cover.png";
  return path.startsWith("http") ? path : `${base}${path}`;
});

useHead(() => ({
  titleTemplate: (chunk) => (chunk ? `${chunk} - ${siteTitle.value}` : siteTitle.value),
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
```

### 2. `app/error.vue`

```vue
<script setup lang="ts">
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
```

### 3. `app/components/LanguageSwitcher.vue`

```vue
<script setup lang="ts">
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
```

### 4. `app/components/ColorModeButton.vue`

```vue
<script setup lang="ts">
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
```

### 5. `app/layouts/default.vue`

```vue
<script setup lang="ts">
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
```

### 6. `app/stores/app.ts`

```ts
import { defineStore } from "pinia";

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
```

### 7. `app/composables/useAppSeo.ts`

```ts
export interface PageSeoOptions {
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
```

### 8. `app/pages/index.vue` & `app/pages/about.vue`

`app/pages/index.vue`:
```vue
<script setup lang="ts">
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
```

`app/pages/about.vue`:
```vue
<script setup lang="ts">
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
```

### 9. Shared & Server Templates (`shared/` + `server/`)

`shared/types/api.ts`:
```ts
export interface HealthResponse {
  status: "ok";
  timestamp: string;
  env: string;
}

export interface ApiErrorPayload {
  statusCode: number;
  message: string;
}
```

`shared/utils/schemas.ts`:
```ts
import { z } from "zod";

export const echoPayloadSchema = z.object({
  message: z.string().trim().min(1).max(500),
});

export type EchoPayload = z.infer<typeof echoPayloadSchema>;
```

`server/api/health.get.ts`:
```ts
import type { HealthResponse } from "~~/shared/types/api";

export default defineEventHandler((event): HealthResponse => {
  setHeader(event, "Cache-Control", "no-store");
  return {
    status: "ok",
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || "development",
  };
});
```

`server/api/demo/echo.post.ts`:
```ts
import { echoPayloadSchema } from "~~/shared/utils/schemas";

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
```
