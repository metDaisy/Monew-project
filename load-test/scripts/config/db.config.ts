const DBConfig = {
  postgres: {
    url: postgresUrl(),
    username: "monew",
    password: "monew123",
    dbName: "monew",
    host: "db",
  },
}

function postgresUrl(): string {
  return `postgres://${DBConfig.postgres.username}:${DBConfig.postgres.password}@${DBConfig.postgres.host}:5432/${DBConfig.postgres.dbName}?sslmode=disable`
}

export default DBConfig;
