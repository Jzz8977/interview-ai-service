/**
 * 极简日志。MVP 阶段不引日志库，保持轻量。
 */
function ts(): string {
  return new Date().toISOString();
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
