import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';
import { config as loadEnv } from 'dotenv';

// Cargar variables del .env
loadEnv();

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'postgres',
  password: process.env.DB_PASS ?? 'postgres',
  database: process.env.DB_NAME ?? 'mydb',

  schema: process.env.DB_SCHEMA ?? 'public',

  // Carga dinámica de entidades
  entities: [join(__dirname, '..', 'entity', '**', '*.{ts,js}')],

  // Nunca usar synchronize en producción
  synchronize: false,

  // Logging
  logging: process.env.DB_LOGGING === 'true',

  // Reintentos de conexión
  retryAttempts: Number(process.env.DB_RETRY_ATTEMPTS ?? 5),
  retryDelay: Number(process.env.DB_RETRY_DELAY_MS ?? 2000),

  // SSL dinámico
  ssl:
    process.env.DB_SSL === 'true'
      ? {
          rejectUnauthorized:
            process.env.DB_SSL_REJECT_UNAUTHORIZED === 'true',
        }
      : false,

  // Opciones adicionales del pool del driver `pg`
  extra: {
    max: Number(process.env.DB_POOL_MAX ?? 10),
    idleTimeoutMillis: Number(process.env.DB_POOL_IDLE_MS ?? 10000),
    connectionTimeoutMillis: Number(
      process.env.DB_CONN_TIMEOUT_MS ?? 30000,
    ),
    keepAlive: true,

    // Timeouts PostgreSQL
    statement_timeout: Number(process.env.PG_STATEMENT_TIMEOUT_MS ?? 10000),
    idle_in_transaction_session_timeout: Number(
      process.env.PG_IDLE_XACT_TIMEOUT_MS ?? 30000,
    ),

    application_name: process.env.PG_APP_NAME ?? 'backend-api',
  },
};
