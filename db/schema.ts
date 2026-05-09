import { pgTable, serial, text, timestamp, jsonb, integer } from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: serial().primaryKey(),
  sessionId: text("session_id").notNull(),
  name: text().notNull(),
  location: text().default(""),
  phone: text().default(""),
  email: text().default(""),
  portfolio: text().default(""),
  yearsOfExperience: integer("years_of_experience").default(0),
  workExperience: jsonb("work_experience").default([]),
  education: jsonb().default([]),
  skills: jsonb().default([]),
  summary: text().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const resumes = pgTable("resumes", {
  id: serial().primaryKey(),
  sessionId: text("session_id").notNull(),
  profileId: integer("profile_id").references(() => profiles.id),
  title: text().notNull(),
  template: text().default("modern"),
  content: jsonb().notNull(),
  jobDescription: text("job_description").default(""),
  atsScore: integer("ats_score").default(0),
  coverLetter: text("cover_letter").default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
