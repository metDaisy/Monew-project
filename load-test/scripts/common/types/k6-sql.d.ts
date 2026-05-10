declare module 'k6/x/sql' {
  export interface Database {
    query(query: string, ...args: any[]): any[];
    exec(query: string, ...args: any[]): void;
    close(): void;
  }
  export function open(driver: string, connectionString: string): Database;
}

declare module 'k6/x/sql/driver/postgres' {
  const postgres: string;
  export default postgres;
}
