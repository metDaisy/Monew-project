const DBConfig = {
  postgres: {
    username: 'monew',
    password: 'monew123',
    dbName: 'monew',
    host: 'db',
    get url(): string {
      return `postgres://${this.username}:${this.password}@${this.host}:5432/${this.dbName}?sslmode=disable`;
    },
  },
};

export default DBConfig;
