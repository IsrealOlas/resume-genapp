import type { Context } from "@netlify/functions";
import { db } from "../../db/index.js";
import { resumes } from "../../db/schema.js";
import { eq, and } from "drizzle-orm";

export default async (req: Request, _context: Context) => {
  const url = new URL(req.url);
  const sessionId = req.headers.get("x-session-id") || "";
  const pathParts = url.pathname.split("/").filter(Boolean);
  const resumeId = pathParts[pathParts.length - 1];
  const isIdRoute = resumeId && resumeId !== "resumes";

  if (req.method === "GET" && !isIdRoute) {
    const all = await db.select().from(resumes).where(eq(resumes.sessionId, sessionId));
    return Response.json(all);
  }

  if (req.method === "GET" && isIdRoute) {
    const [resume] = await db.select().from(resumes).where(
      and(eq(resumes.id, parseInt(resumeId)), eq(resumes.sessionId, sessionId))
    );
    if (!resume) return new Response("Not found", { status: 404 });
    return Response.json(resume);
  }

  if (req.method === "POST") {
    const body = await req.json();
    const [resume] = await db.insert(resumes).values({
      sessionId,
      profileId: body.profileId || null,
      title: body.title || "Untitled Resume",
      template: body.template || "modern",
      content: body.content || {},
      jobDescription: body.jobDescription || "",
      atsScore: body.atsScore || 0,
      coverLetter: body.coverLetter || "",
    }).returning();
    return Response.json(resume, { status: 201 });
  }

  if (req.method === "PUT" && isIdRoute) {
    const body = await req.json();
    const [resume] = await db.update(resumes)
      .set({
        title: body.title,
        template: body.template,
        content: body.content,
        jobDescription: body.jobDescription,
        atsScore: body.atsScore,
        coverLetter: body.coverLetter,
        updatedAt: new Date(),
      })
      .where(and(eq(resumes.id, parseInt(resumeId)), eq(resumes.sessionId, sessionId)))
      .returning();
    if (!resume) return new Response("Not found", { status: 404 });
    return Response.json(resume);
  }

  if (req.method === "DELETE" && isIdRoute) {
    await db.delete(resumes).where(
      and(eq(resumes.id, parseInt(resumeId)), eq(resumes.sessionId, sessionId))
    );
    return new Response(null, { status: 204 });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: ["/api/resumes", "/api/resumes/:id"],
};
