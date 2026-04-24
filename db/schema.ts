import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  boolean,
} from "drizzle-orm/mysql-core";

// ─── Users (OAuth) ───
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Videos ───
export const videos = mysqlTable("videos", {
  id: serial("id").primaryKey(),
  vimeoUrl: varchar("vimeo_url", { length: 255 }).notNull(),
  vimeoId: varchar("vimeo_id", { length: 50 }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  vimeoThumbnailUrl: varchar("vimeo_thumbnail_url", { length: 500 }),
  displayOrder: int("display_order").default(0).notNull(),
  featuredOnHome: boolean("featured_on_home").default(false).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Video = typeof videos.$inferSelect;
export type InsertVideo = typeof videos.$inferInsert;

// ─── Service Cards ───
export const serviceCards = mysqlTable("service_cards", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  description: text("description"),
  imageUrl: varchar("image_url", { length: 500 }).notNull(),
  displayOrder: int("display_order").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ServiceCard = typeof serviceCards.$inferSelect;
export type InsertServiceCard = typeof serviceCards.$inferInsert;

// ─── Site Content ───
export const siteContent = mysqlTable("site_content", {
  id: serial("id").primaryKey(),
  section: varchar("section", { length: 50 }).notNull(),
  key: varchar("key", { length: 50 }).notNull(),
  value: text("value"),
  mediaUrl: varchar("media_url", { length: 500 }),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type SiteContent = typeof siteContent.$inferSelect;
export type InsertSiteContent = typeof siteContent.$inferInsert;

// ─── Local Admin Users (simple username/password for admin panel) ───
export const localAdmins = mysqlTable("local_admins", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type LocalAdmin = typeof localAdmins.$inferSelect;
export type InsertLocalAdmin = typeof localAdmins.$inferInsert;
