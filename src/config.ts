import 'dotenv/config';

function required(name: string, fallback?: string): string {
  const v = process.env[name] ?? fallback;
  if (v === undefined || v === '') {
    throw new Error(`Missing required env var: ${name}`);
  }
  return v;
}

export const VERSION = '0.1.0';

export const config = {
  port: Number(process.env.PORT ?? 3001),
  nodeEnv: process.env.NODE_ENV ?? 'development',

  jwtSecret: required('JWT_SECRET', 'please-change-me-in-production'),

  deepseek: {
    apiKey: process.env.DEEPSEEK_API_KEY ?? '',
    baseUrl: process.env.DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com',
    model: process.env.DEEPSEEK_MODEL ?? 'deepseek-chat',
  },

  embedding: {
    provider: process.env.EMBEDDING_PROVIDER ?? 'siliconflow',
    siliconflowApiKey: process.env.SILICONFLOW_API_KEY ?? '',
    siliconflowModel: process.env.SILICONFLOW_MODEL ?? 'BAAI/bge-m3',
  },

  sqlitePath: process.env.SQLITE_PATH ?? './data/questions.db',
  lancedbPath: process.env.LANCEDB_PATH ?? './data/vectors',

  allowedOrigins: (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
} as const;

/**
 * 分类 key → 中文名映射表（写死，供 GET /api/categories 用）。
 * key 来自 data/raw 下的目录名。未命中的 key 直接回退用 key 本身。
 */
export const CATEGORY_NAMES: Record<string, string> = {
  // 后端
  'database-basics': '数据库基础',
  distributed: '分布式',
  'high-availability': '高可用',
  'high-performance': '高性能',
  'java-basics': 'Java 基础',
  'java-collection': 'Java 集合',
  'java-concurrent': 'Java 并发',
  'java-features': 'Java 新特性',
  'java-io': 'Java IO',
  jvm: 'JVM',
  mysql: 'MySQL',
  network: '计算机网络',
  os: '操作系统',
  redis: 'Redis',
  sql: 'SQL',
  'system-design': '系统设计',
  // 前端
  ECMAScript: 'ECMAScript',
  css: 'CSS',
  html: 'HTML',
  js: 'JavaScript',
  nodejs: 'Node.js',
};

export function categoryName(key: string): string {
  return CATEGORY_NAMES[key] ?? key;
}
