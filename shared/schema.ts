import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().unique(),
  plan: text("plan", { enum: ["free", "premium", "pro"] }).notNull().default("free"),
  requestsUsedToday: integer("requests_used_today").notNull().default(0),
  lastResetDate: timestamp("last_reset_date").notNull().defaultNow(),
});

export const codeSubmissions = pgTable("code_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull(),
  codeInput: text("code_input").notNull(),
  correctedCode: text("corrected_code").notNull(),
  reasoning: text("reasoning").notNull(),
  language: text("language").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  userId: true,
  plan: true,
});

export const insertCodeSubmissionSchema = createInsertSchema(codeSubmissions).pick({
  userId: true,
  codeInput: true,
  correctedCode: true,
  reasoning: true,
  language: true,
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
  name: true,
  email: true,
  message: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCodeSubmission = z.infer<typeof insertCodeSubmissionSchema>;
export type CodeSubmission = typeof codeSubmissions.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;

export const PLAN_LIMITS = {
  free: { requests: 2, maxWords: 300 },
  premium: { requests: 40, maxWords: 800 },
  pro: { requests: 80, maxWords: 1500 },
} as const;
