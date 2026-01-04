import { pgTable, text, serial, integer, boolean, timestamp, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";
import { users } from "./models/auth";

export const jobs = pgTable("jobs", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  companyName: text("company_name").notNull(),
  location: text("location").notNull(),
  locationType: text("location_type").notNull(), // remote, hybrid, onsite
  type: text("type").notNull(), // full-time, part-time, contract, internship
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  requirements: text("requirements").array(),
  employerId: text("employer_id").notNull(), // Will reference users.id
  createdAt: timestamp("created_at").defaultNow(),
});

export const applications = pgTable("applications", {
  id: uuid("id").defaultRandom().primaryKey(),
  jobId: uuid("job_id").notNull(),
  userId: text("user_id").notNull(), // Will reference users.id
  status: text("status").default("pending"), // pending, reviewed, rejected, accepted
  appliedAt: timestamp("applied_at").defaultNow(),
});

export const insertJobSchema = createInsertSchema(jobs).omit({ 
  id: true, 
  createdAt: true, 
  employerId: true 
});
export const insertApplicationSchema = createInsertSchema(applications).omit({ 
  id: true, 
  appliedAt: true,
  status: true 
});

export type Job = typeof jobs.$inferSelect;
export type Application = typeof applications.$inferSelect;

export type InsertJob = z.infer<typeof insertJobSchema>;
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
