#!/usr/bin/env node
import { execSync } from "node:child_process";

const MIN_NODE_MAJOR = 22;
const MIN_NODE_MINOR = 12;

function runVersion(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
      .trim()
      .replace(/^v/, "");
  } catch {
    return null;
  }
}

function parseSemver(version) {
  if (!version) return null;
  const match = version.match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!match) return null;
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

async function fetchLatestNpm(pkg) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`https://registry.npmjs.org/${pkg}/latest`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    return data.version || null;
  } catch {
    return null;
  }
}

async function main() {
  const nodeVersion = runVersion("node -v");
  const npmVersion = runVersion("npm -v");
  const pnpmVersion = runVersion("pnpm -v");

  const [latestNpm, latestPnpm] = await Promise.all([
    fetchLatestNpm("npm"),
    fetchLatestNpm("pnpm"),
  ]);

  const parsedNode = parseSemver(nodeVersion);
  const nodeOk =
    parsedNode &&
    (parsedNode.major > MIN_NODE_MAJOR ||
      (parsedNode.major === MIN_NODE_MAJOR && parsedNode.minor >= MIN_NODE_MINOR));

  const parsedPnpm = parseSemver(pnpmVersion);
  const pnpmOk = Boolean(parsedPnpm && parsedPnpm.major >= 10);

  console.log("=== Nuxt 全栈开发环境工具链检查 ===");
  console.log(
    `Node.js : ${nodeVersion ?? "未安装"} (最低要求 >= ${MIN_NODE_MAJOR}.${MIN_NODE_MINOR}.0) -> ${nodeOk ? "正常" : "需要安装或升级"}`,
  );
  console.log(
    `npm     : ${npmVersion ?? "未安装"}${latestNpm ? ` (最新版: ${latestNpm})` : ""}`,
  );
  console.log(
    `pnpm    : ${pnpmVersion ?? "未安装"}${latestPnpm ? ` (最新版: ${latestPnpm})` : ""} -> ${pnpmOk ? "正常" : "建议安装或升级"}`,
  );

  const recommendations = [];
  if (!nodeOk) {
    recommendations.push(
      process.platform === "win32"
        ? "安装 Node.js LTS: winget install OpenJS.NodeJS.LTS（或使用 fnm / nvm-windows）"
        : "安装 Node.js LTS: fnm install --lts && fnm use --lts（或 nvm install --lts）",
    );
  }
  if (!npmVersion || (latestNpm && npmVersion !== latestNpm)) {
    recommendations.push("升级 npm: npm install -g npm@latest");
  }
  if (!pnpmOk || (latestPnpm && pnpmVersion !== latestPnpm)) {
    recommendations.push(
      "升级或启用最新版 pnpm: pnpm self-update（或 corepack enable && corepack prepare pnpm@latest --activate）",
    );
  }

  if (recommendations.length > 0) {
    console.log("\n建议执行以下操作：");
    for (const item of recommendations) {
      console.log(`  - ${item}`);
    }
  } else {
    console.log("\n本机 Node / npm / pnpm 工具链已就绪，可直接搭建 Nuxt 4+ 全栈项目！");
  }

  process.exit(nodeOk && pnpmOk ? 0 : 1);
}

main();
