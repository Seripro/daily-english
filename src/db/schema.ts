import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const messagesTable = sqliteTable("messages", {
  id: integer().primaryKey({ autoIncrement: true }),
  date: text().notNull().unique(),
  title: text().notNull(),
  content: text().notNull(),
  source_url: text().notNull().unique(),
});
