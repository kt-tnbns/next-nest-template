import { get } from 'env-var';

export const appConfig = {
  port: get('PORT').required().default(3000).asPortNumber(),
  env: get('NODE_ENV').required().asString(),
  cors: {
    allowedOrigins: get('CORS_ORIGIN').required().asString().split(','),
    credentials: get('CORS_CREDENTIALS').required().asBool(),
  },
} as const;
