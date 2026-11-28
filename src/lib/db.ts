import "server-only";
import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  if (process.env.NODE_ENV === 'development') {
    console.info('[db] Server running without DATABASE_URL. Database queries will return empty results.');
  } else {
    console.warn('[db] DATABASE_URL not found.');
  }
}

const baseSql = databaseUrl ? neon(databaseUrl) : null;

export const sql = (async (strings: TemplateStringsArray, ...values: any[]) => {
  if (!baseSql) {
    return [];
  }
  return await baseSql(strings, ...values);
}) as unknown as ReturnType<typeof neon>;

export default sql;
