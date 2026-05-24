import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import DATABASE from './database.token';
import * as schema from '../db/schema';
import { CustomerRepository } from './repository/customer.repository';

@Module({
  providers: [
    CustomerRepository,
    {
      provide: DATABASE,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const pool = new Pool({
          connectionString: config.getOrThrow('DATABASE_URL'),
        });

        return drizzle(pool, { schema });
      },
    },
  ],

  exports: [DATABASE, CustomerRepository],
})
export class DatabaseModule {}

export type DrizzleDB = NodePgDatabase<typeof schema>;
