// Environment-based configuration loader

interface Config {
  port: number;
  env: string;
  logLevel: string;
}

export const config: Config = {
  port: parseInt(process.env.PORT ?? '3000', 10),
  env: process.env.NODE_ENV ?? 'development',
  logLevel: process.env.LOG_LEVEL ?? 'info',
};
