import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core';

export const customers = pgTable('customers', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  username: text('username').notNull().unique(),
  createdAt: timestamp('created_at').defaultNow(),
});

export type Customer = typeof customers.$inferSelect;
export type CustomerInsert = typeof customers.$inferInsert;
