import * as lancedb from '@lancedb/lancedb';
import { config } from '../config.js';

export const CHUNKS_TABLE = 'chunks';

let conn: lancedb.Connection | null = null;

export async function getLanceDb(): Promise<lancedb.Connection> {
  if (conn) return conn;
  conn = await lancedb.connect(config.lancedbPath);
  return conn;
}

/** 打开 chunks 表（检索时用）。表不存在会抛错。 */
export async function openChunksTable(): Promise<lancedb.Table> {
  const db = await getLanceDb();
  return db.openTable(CHUNKS_TABLE);
}
