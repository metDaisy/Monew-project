import sql from "k6/x/sql";
import driver from "k6/x/sql/driver/postgres";
import DBConfig from "@/config/db.config";

const db = sql.open(driver, DBConfig.postgres.url);

export function close() {
  db.close();
}

export default function query<T>(sql: string): T[] {
  return db.query(sql) as T[];
}
