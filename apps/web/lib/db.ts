import { readFileSync } from "fs";
import { resolve } from "path";
import initSqlJs from "sql.js";

type SqlDatabase = Awaited<ReturnType<typeof initSqlJs>>["Database"]["prototype"];

let db: SqlDatabase | null = null;
let normalizedDb: SqlDatabase | null = null;

// DATA_DIR comes from the environment; defaults to <repo>/data/db when run from apps/web.
const dataDir = process.env.DATA_DIR ?? resolve(process.cwd(), "..", "..", "data", "db");

async function initSql(): Promise<Awaited<ReturnType<typeof initSqlJs>>> {
  // sql.js is a server external (see next.config.ts), so in Node it finds its
  // own .wasm file next to itself — no locateFile needed.
  return initSqlJs();
}

export async function getDb(): Promise<SqlDatabase> {
  if (db) return db;
  const Sql = await initSql();
  const dbPath = resolve(dataDir, `foods.${process.env.DB_VERSION}.db`);
  db = new Sql.Database(readFileSync(dbPath));

  return db;
}

export async function getNormalizedDb(): Promise<SqlDatabase> {
  if (normalizedDb) return normalizedDb;
  const Sql = await initSql();
  const dbPath = resolve(dataDir, `foods-normalized.${process.env.DB_VERSION}.db`);
  normalizedDb = new Sql.Database(readFileSync(dbPath));

  return normalizedDb;
}

export function rowsToObjects(result: ReturnType<SqlDatabase["exec"]>): Record<string, unknown>[] {
  if (!result.length) return [];
  const { columns, values } = result[0];

  // Turns each row array into an object keyed by column name.
  return values.map((row) => Object.fromEntries(columns.map((col, position) => [col, row[position]])));
}
