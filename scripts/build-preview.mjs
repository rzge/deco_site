import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const apiDir = path.join(root, "src", "app", "api");
const apiBackup = path.join(root, ".preview-api-backup");
const previewDir = path.join(root, ".next-preview");

const normalizeBasePath = (value) => {
  const trimmed = (value ?? "").trim();
  if (!trimmed || trimmed === "/") return "";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}`;
};

const repo = process.env.GITHUB_REPOSITORY || "rzge/deco_site";
const [owner, repoName] = repo.split("/");
if (!owner || !repoName) {
  console.error(`Invalid GITHUB_REPOSITORY: ${repo}`);
  process.exit(1);
}

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH)
    : normalizeBasePath(`/${repoName}`);

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  `https://${owner.toLowerCase()}.github.io${basePath}`
).replace(/\/+$/, "");

if (await fs.stat(apiBackup).catch(() => null)) {
  console.error(
    `Найден ${apiBackup}. Вероятно, предыдущая preview-сборка была прервана. Восстановите src/app/api вручную и удалите резервную копию.`,
  );
  process.exit(1);
}

const buildEnv = {
  ...process.env,
  NEXT_PUBLIC_PREVIEW: "1",
  NEXT_PUBLIC_BASE_PATH: basePath,
  NEXT_PUBLIC_SITE_URL: siteUrl,
  NEXT_PUBLIC_YM_ID: "",
  NEXT_PUBLIC_YANDEX_VERIFICATION: "",
  NEXT_PUBLIC_GOOGLE_VERIFICATION: "",
  NEXT_TELEMETRY_DISABLED: "1",
};

let moved = false;
let exitCode = 1;

try {
  if (await fs.stat(apiDir).catch(() => null)) {
    await fs.rename(apiDir, apiBackup);
    moved = true;
  }

  await fs.rm(previewDir, { recursive: true, force: true });

  console.log(
    `Preview build: ${siteUrl} (basePath: ${basePath || "/"}), API отключён на время сборки.`,
  );

  const result = spawnSync(process.execPath, [nextBin, "build"], {
    cwd: root,
    env: buildEnv,
    stdio: "inherit",
  });
  exitCode = result.status ?? 1;
} finally {
  if (moved) {
    await fs.rename(apiBackup, apiDir);
  }
}

if (exitCode !== 0) {
  process.exit(exitCode);
}

const indexFile = path.join(previewDir, "index.html");
await fs.access(indexFile);

// Next.js не подставляет basePath в url(/fonts/...) внутри собранного CSS.
// Для статического preview в подпапке GitHub Pages исправляем только эти URL.
if (basePath) {
  const staticDir = path.join(previewDir, "_next", "static");
  const stack = [staticDir];
  let patched = 0;

  while (stack.length > 0) {
    const current = stack.pop();
    for (const entry of await fs.readdir(current, { withFileTypes: true })) {
      const entryPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(entryPath);
      } else if (entry.name.endsWith(".css")) {
        const source = await fs.readFile(entryPath, "utf8");
        const next = source.replaceAll("url(/fonts/", `url(${basePath}/fonts/`);
        if (next !== source) {
          await fs.writeFile(entryPath, next, "utf8");
          patched += 1;
        }
      }
    }
  }

  console.log(`CSS для шрифтов обновлён: ${patched} файл(ов).`);
}

// GitHub Pages не должен запускать Jekyll для каталогов _next и файлов с подчёркиванием.
await fs.writeFile(path.join(previewDir, ".nojekyll"), "", "utf8");

console.log(`Preview готов: ${previewDir}`);
console.log("Загружать на GitHub Pages нужно содержимое .next-preview.");
