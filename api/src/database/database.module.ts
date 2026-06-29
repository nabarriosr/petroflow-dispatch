import { Global, Module } from '@nestjs/common';
import { Pool } from 'pg';
import { DATABASE_POOL } from './database.constants';

@Global()
@Module({
  providers: [
    {
      provide: DATABASE_POOL,
      useFactory: () =>
        new Pool({
          host: process.env.DB_HOST ?? 'localhost',
          port: Number(process.env.DB_PORT ?? 5432),
          user: process.env.DB_USER ?? 'petroflow',
          password: process.env.DB_PASSWORD ?? 'petroflow',
          database: process.env.DB_NAME ?? 'petroflow',
        }),
    },
  ],
  exports: [DATABASE_POOL],
})
export class DatabaseModule {}
