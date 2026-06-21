export type Severity = "error" | "warn";

export interface Issue {
  severity: Severity;
  scope: string;
  id: string;
  field: string;
  message: string;
}

export function createLogger() {
  const issues: Issue[] = [];
  return {
    error(scope: string, id: string, field: string, message: string) {
      issues.push({ severity: "error", scope, id, field, message });
    },
    warn(scope: string, id: string, field: string, message: string) {
      issues.push({ severity: "warn", scope, id, field, message });
    },
    all() {
      return issues;
    },
    errors() {
      return issues.filter((i) => i.severity === "error");
    },
    warnings() {
      return issues.filter((i) => i.severity === "warn");
    },
  };
}

export function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export function isValidUrl(v: string): boolean {
  try {
    new URL(v);
    return true;
  } catch {
    return v.startsWith("data:image/");
  }
}

export function isFourDigitYear(v: string): boolean {
  return /^\d{4}$/.test(v);
}

export function printReport(
  logger: ReturnType<typeof createLogger>,
  scope: string,
) {
  const errors = logger.errors();
  const warnings = logger.warnings();
  const all = logger.all();

  if (all.length === 0) {
    console.log(`\x1b[32m✓ ${scope} 通过校验（0 问题）\x1b[0m`);
    return;
  }

  console.log(`\n\x1b[1m── ${scope} ──\x1b[0m`);

  for (const issue of all) {
    const icon = issue.severity === "error" ? "\x1b[31m✗" : "\x1b[33m⚠";
    const color = issue.severity === "error" ? "\x1b[31m" : "\x1b[33m";
    const reset = "\x1b[0m";
    const idPart = issue.id ? ` [${issue.id}]` : "";
    const fieldPart = issue.field ? ` .${issue.field}` : "";
    console.log(
      `${icon} ${color}${issue.scope}${idPart}${fieldPart}${reset} — ${issue.message}`,
    );
  }

  const summary = [];
  if (errors.length > 0) summary.push(`\x1b[31m${errors.length} 错误\x1b[0m`);
  if (warnings.length > 0)
    summary.push(`\x1b[33m${warnings.length} 警告\x1b[0m`);
  console.log(`   合计：${summary.join("，")}`);
}

export function exitWithSummary(
  loggers: {
    name: string;
    logger: ReturnType<typeof createLogger>;
  }[],
) {
  const totalErrors = loggers.reduce((s, l) => s + l.logger.errors().length, 0);
  const totalWarnings = loggers.reduce(
    (s, l) => s + l.logger.warnings().length,
    0,
  );

  console.log(
    `\n\x1b[1m═══════════════════════════════════════════════\x1b[0m`,
  );
  if (totalErrors === 0) {
    console.log(`\x1b[32m  ✓ 校验全部通过\x1b[0m`);
  } else {
    console.log(`\x1b[31m  ✗ 存在 ${totalErrors} 个错误，需修复后提交\x1b[0m`);
  }
  if (totalWarnings > 0) {
    console.log(`\x1b[33m  ⚠ 存在 ${totalWarnings} 个警告，建议优化\x1b[0m`);
  }
  console.log(
    `\x1b[1m═══════════════════════════════════════════════\x1b[0m\n`,
  );

  process.exit(totalErrors > 0 ? 1 : 0);
}
