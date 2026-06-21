import { spawnSync } from "node:child_process";
import path from "node:path";

const tsxPath = path.resolve(
  import.meta.dirname,
  "..",
  "node_modules",
  ".bin",
  "tsx",
);

const scripts = [
  { name: "数据字段校验", file: "validate-data.ts", args: [] },
  {
    name: "图片资源检查",
    file: "check-images.ts",
    args: process.argv.includes("--skip-remote") ? ["--skip-remote"] : [],
  },
];

console.log(`\x1b[1m
╔══════════════════════════════════════════════════╗
║       飞鸽文化馆 · 资料质量统一校验               ║
╚══════════════════════════════════════════════════╝
\x1b[0m`);

let failed = 0;

for (const s of scripts) {
  console.log(`\n\x1b[1m▶ 执行：${s.name}\x1b[0m`);
  const result = spawnSync(
    tsxPath,
    [path.join(import.meta.dirname, s.file), ...s.args],
    {
      stdio: "inherit",
      env: { ...process.env, FORCE_COLOR: "1" },
    },
  );
  if (result.status !== 0) {
    failed++;
  }
}

console.log(`\n\x1b[1m═══════════════════════════════════════════════\x1b[0m`);
if (failed === 0) {
  console.log(`\x1b[32m  ✓ 全部校验环节通过，可以继续构建/提交\x1b[0m`);
} else {
  console.log(`\x1b[31m  ✗ ${failed} 个校验环节失败，请修复后重试\x1b[0m`);
}
console.log(`\x1b[1m═══════════════════════════════════════════════\x1b[0m\n`);
process.exit(failed > 0 ? 1 : 0);
