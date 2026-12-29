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

  console.log("=== Nuxt Full-Stack Toolchain Check ===");
  console.log(
    `Node.js : ${nodeVersion ?? "NOT INSTALLED"} (min >= ${MIN_NODE_MAJOR}.${MIN_NODE_MINOR}.0) -> ${nodeOk ? "OK" : "UPGRADE REQUIRED"}`,
  );
  console.log(
    `npm     : ${npmVersion ?? "NOT INSTALLED"}${latestNpm ? ` (latest: ${latestNpm})` : ""}`,
  );
  console.log(
    `pnpm    : ${pnpmVersion ?? "NOT INSTALLED"}${latestPnpm ? ` (latest: ${latestPnpm})` : ""} -> ${pnpmOk ? "OK" : "INSTALL/UPGRADE RECOMMENDED"}`,
  );

  const recommendations = [];
  if (!nodeOk) {
    recommendations.push(
      process.platform === "win32"
        ? "Install Node.js LTS: winget install OpenJS.NodeJS.LTS (or use fnm/nvm-windows)"
        : "Install Node.js LTS: fnm install --lts && fnm use --lts (or nvm install --lts)",
    );
  }
  if (!npmVersion || (latestNpm && npmVersion !== latestNpm)) {
    recommendations.push("Upgrade npm: npm install -g npm@latest");
  }
  if (!pnpmOk || (latestPnpm && pnpmVersion !== latestPnpm)) {
    recommendations.push(
      "Upgrade/enable latest pnpm: pnpm self-update (or: corepack enable && corepack prepare pnpm@latest --activate)",
    );
  }

  if (recommendations.length > 0) {
    console.log("\nRecommended actions:");
    for (const item of recommendations) {
      console.log(`  - ${item}`);
    }
  } else {
    console.log("\nAll toolchain versions are up to date and ready for Nuxt 4+!");
  }

  process.exit(nodeOk && pnpmOk ? 0 : 1);
}

main();
