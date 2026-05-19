import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from '../config.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = join(__dirname, 'schema.sql');

let db: Database.Database | null = null;

/** 获取（懒初始化）SQLite 连接，并确保表结构存在。 */
export function getDb(): Database.Database {
  if (db) return db;
  db = new Database(config.sqlitePath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(readFileSync(SCHEMA_PATH, 'utf8'));
  return db;
}

/** 显式建表（脚本里用）。 */
export function initSchema(database: Database.Database): void {
  database.exec(readFileSync(SCHEMA_PATH, 'utf8'));
}

export function closeDb(): void {
  if (db) {
    db.close();
    db = null;
  }
}
