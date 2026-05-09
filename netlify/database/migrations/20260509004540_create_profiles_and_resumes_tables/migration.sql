CREATE TABLE "profiles" (
	"id" serial PRIMARY KEY,
	"session_id" text NOT NULL,
	"name" text NOT NULL,
	"location" text DEFAULT '',
	"phone" text DEFAULT '',
	"email" text DEFAULT '',
	"portfolio" text DEFAULT '',
	"years_of_experience" integer DEFAULT 0,
	"work_experience" jsonb DEFAULT '[]',
	"education" jsonb DEFAULT '[]',
	"skills" jsonb DEFAULT '[]',
	"summary" text DEFAULT '',
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "resumes" (
	"id" serial PRIMARY KEY,
	"session_id" text NOT NULL,
	"profile_id" integer,
	"title" text NOT NULL,
	"template" text DEFAULT 'modern',
	"content" jsonb NOT NULL,
	"job_description" text DEFAULT '',
	"ats_score" integer DEFAULT 0,
	"cover_letter" text DEFAULT '',
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "resumes" ADD CONSTRAINT "resumes_profile_id_profiles_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id");