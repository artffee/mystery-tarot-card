import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(), kind: text("kind").notNull(),
  name: text("name").notNull(), email: text("email").notNull(),
  product: text("product").notNull(), details: text("details").notNull(),
  message: text("message").notNull(), consent: integer("consent").notNull(),
  status: text("status").notNull().default("new"),
  sourceKey: text("source_key").notNull(), createdAt: integer("created_at").notNull(),
}, table => [index("enquiries_source_time").on(table.sourceKey, table.createdAt), index("enquiries_created").on(table.createdAt)]);
