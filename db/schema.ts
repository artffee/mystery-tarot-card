import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(), kind: text("kind").notNull(),
  name: text("name").notNull(), email: text("email").notNull(),
  product: text("product").notNull(), details: text("details").notNull(),
  message: text("message").notNull(), consent: integer("consent").notNull(),
  status: text("status").notNull().default("new"),
  sourceKey: text("source_key").notNull(), createdAt: integer("created_at").notNull(),
}, table => [index("enquiries_source_time").on(table.sourceKey, table.createdAt), index("enquiries_created").on(table.createdAt)]);
export const pageViews = sqliteTable("page_views", {
  id: text("id").primaryKey(),
  day: text("day").notNull(),
  visitorKey: text("visitor_key").notNull(),
  path: text("path").notNull(),
  referrer: text("referrer").notNull(),
  country: text("country").notNull(),
  createdAt: integer("created_at").notNull(),
}, table => [index("page_views_day_visitor").on(table.day, table.visitorKey), index("page_views_created").on(table.createdAt), index("page_views_visitor_time").on(table.visitorKey,table.createdAt)]);
