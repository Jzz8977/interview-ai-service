/**
 * 极简日志。MVP 阶段不引日志库，保持轻量。
 */
function ts(): string {
  return new Date().toISOString();
}

/** 截断长文本用于日志，避免刷屏；保留首部并标注原长度。 */
export function trunc(s: string, max = 300): string {
  return s.length <= max ? s : `${s.slice(0, max)}…(共${s.length}字)`;
}

export const logger = {
  info(msg: string, meta?: unknown): void {
    console.log(`[${ts()}] INFO  ${msg}`, meta ?? '');
  },
  warn(msg: string, meta?: unknown): void {
    console.warn(`[${ts()}] WARN  ${msg}`, meta ?? '');
  },
  error(msg: string, meta?: unknown): void {
    console.error(`[${ts()}] ERROR ${msg}`, meta ?? '');
  },
};
