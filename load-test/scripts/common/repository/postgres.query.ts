import sql from 'k6/x/sql';
import driver from 'k6/x/sql/driver/postgres';
import DBConfig from '@/config/db.config';

export default function executeQuery<T>(queryString: string): T[] {
  const db = sql.open(driver, DBConfig.postgres.url);

  try {
    return db.query(queryString) as T[];
  } finally {
    db.close();
  }
}
