import fs from "node:fs";
import path from "node:path";
import {
  timelineData,
  nationalGiftData,
  bikeModelData,
} from "../src/data/museumData";
import {
  createLogger,
  isValidUrl,
  printReport,
  exitWithSummary,
} from "./_shared";

const SCOPE_IMG = "图片资源";
const SCOPE_FB = "兜底机制";

const imgLogger = createLogger();
const fbLogger = createLogger();

interface ImageRecord {
  scope: string;
  id: string;
  field: string;
  url: string;
}

function collectImages(): ImageRecord[] {
  const list: ImageRecord[] = [];
  timelineData.forEach((n) =>
    list.push({ scope: "年代轴", id: n.year, field: "image", url: n.image }),
  );
  nationalGiftData.forEach((g) =>
    list.push({ scope: "国礼专题", id: g.id, field: "image", url: g.image }),
  );
  bikeModelData.forEach((b) =>
    list.push({ scope: "车型陈列", id: b.id, field: "image", url: b.image }),
  );
  return list;
}

function validateUrlFormat(images: ImageRecord[]) {
  images.forEach(({ scope, id, field, url }) => {
    if (!url) {
      imgLogger.error(scope, id, field, "图片 URL 为空");
      return;
    }
    if (!isValidUrl(url)) {
      imgLogger.error(
        scope,
        id,
        field,
        `图片 URL 格式非法：${url.slice(0, 80)}${url.length > 80 ? "…" : ""}`,
      );
      return;
    }
    if (url.startsWith("data:image/")) {
      imgLogger.warn(
        scope,
        id,
        field,
        "使用内嵌 data URI，建议替换为远程或本地图片资源以减少包体积",
      );
    }
    if (url.includes(" ")) {
      imgLogger.error(scope, id, field, "URL 包含空格，需 URL 编码");
    }
  });
}

async function checkRemoteReachability(images: ImageRecord[]) {
  const httpImages = images.filter(
    (i) => i.url.startsWith("http://") || i.url.startsWith("https://"),
  );
  if (httpImages.length === 0) return;

  console.log(
    `\n\x1b[2m  正在抽样检测远程图片可达性（仅 HEAD 请求，超时 5s）…\x1b[0m`,
  );

  const results = await Promise.allSettled(
    httpImages.map(async ({ scope, id, field, url }) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const resp = await fetch(url, {
          method: "HEAD",
          signal: controller.signal,
          headers: { "User-Agent": "museum-image-checker/1.0" },
        });
        clearTimeout(timer);
        if (!resp.ok) {
          imgLogger.warn(
            scope,
            id,
            field,
            `远程图片返回 ${resp.status}：${url.slice(0, 80)}`,
          );
        }
      } catch (err) {
        clearTimeout(timer);
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes("abort") || msg.includes("timeout")) {
          imgLogger.warn(
            scope,
            id,
            field,
            `远程图片请求超时：${url.slice(0, 80)}`,
          );
        } else {
          imgLogger.warn(
            scope,
            id,
            field,
            `远程图片不可达（${msg.slice(0, 40)}）：${url.slice(0, 80)}`,
          );
        }
      }
    }),
  );

  void results;
}

function scanMuseumImageUsage() {
  const projectRoot = path.resolve(import.meta.dirname, "..");
  const srcDir = path.join(projectRoot, "src");

  function walk(dir: string, files: string[] = []): string[] {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, files);
      else if (/\.(tsx?|jsx?)$/.test(e.name)) files.push(p);
    }
    return files;
  }

  const files = walk(srcDir);
  const museumImageFiles = files.filter((f) => {
    const content = fs.readFileSync(f, "utf-8");
    return content.includes("MuseumImage");
  });

  museumImageFiles.forEach((file) => {
    const content = fs.readFileSync(file, "utf-8");
    const rel = path.relative(projectRoot, file);

    const regex = /<MuseumImage\b[^>]*>/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(content)) !== null) {
      const tag = match[0];
      if (!tag.includes("fallback")) {
        fbLogger.warn(
          SCOPE_FB,
          rel,
          "MuseumImage",
          `未显式传入 fallback 属性（将使用全局默认兜底），在 ${rel} 中的：${tag.slice(0, 100)}…`,
        );
      }
      if (!tag.includes("alt=")) {
        fbLogger.error(
          SCOPE_FB,
          rel,
          "MuseumImage",
          `缺少 alt 属性：${tag.slice(0, 100)}…`,
        );
      }
      if (!tag.includes("src=")) {
        fbLogger.error(
          SCOPE_FB,
          rel,
          "MuseumImage",
          `缺少 src 属性：${tag.slice(0, 100)}…`,
        );
      }
    }
  });
}

function validatePlaceholderSvgs() {
  const utilsPath = path.resolve(
    import.meta.dirname,
    "..",
    "src",
    "lib",
    "utils.ts",
  );
  if (!fs.existsSync(utilsPath)) {
    fbLogger.error(
      SCOPE_FB,
      "utils.ts",
      "placeholders",
      "src/lib/utils.ts 不存在，兜底 SVG 丢失",
    );
    return;
  }
  const content = fs.readFileSync(utilsPath, "utf-8");
  ["placeholderSvg", "bikePlaceholderSvg", "giftPlaceholderSvg"].forEach(
    (name) => {
      if (!content.includes(`export const ${name}`)) {
        fbLogger.error(
          SCOPE_FB,
          "utils.ts",
          name,
          `缺少 ${name} 兜底 SVG 导出`,
        );
      }
    },
  );
}

const skipRemote = process.argv.includes("--skip-remote");

const images = collectImages();
console.log(`\x1b[1m📷 图片资源检查\x1b[0m 共收集 ${images.length} 张配图\n`);

validateUrlFormat(images);
validatePlaceholderSvgs();
scanMuseumImageUsage();

if (!skipRemote) {
  await checkRemoteReachability(images);
} else {
  console.log(`\x1b[2m  --skip-remote 已设置，跳过远程可达性检测\x1b[0m`);
}

printReport(imgLogger, SCOPE_IMG);
printReport(fbLogger, SCOPE_FB);

exitWithSummary([
  { name: SCOPE_IMG, logger: imgLogger },
  { name: SCOPE_FB, logger: fbLogger },
]);
