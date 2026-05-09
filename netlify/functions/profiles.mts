import type { Context } from "@netlify/functions";
import { db } from "../../db/index.js";
import { profiles } from "../../db/schema.js";
import { eq, and } from "drizzle-orm";

export default async (req: Request, _context: Context) => {
  const url = new URL(req.url);
  const sessionId = req.headers.get("x-session-id") || "";
  const pathParts = url.pathname.split("/").filter(Boolean);
  const profileId = pathParts[pathParts.length - 1];
  const isIdRoute = profileId && profileId !== "profiles";

  if (req.method === "GET" && !isIdRoute) {
    const all = await db.select().from(profiles).where(eq(profiles.sessionId, sessionId));
    return Response.json(all);
  }

  if (req.method === "GET" && isIdRoute) {
    const [profile] = await db.select().from(profiles).where(
      and(eq(profiles.id, parseInt(profileId)), eq(profiles.sessionId, sessionId))
    );
    if (!profile) return new Response("Not found", { status: 404 });
    return Response.json(profile);
  }

  if (req.method === "POST") {
    const body = await req.json();
    const [profile] = await db.insert(profiles).values({
      sessionId,
      name: body.name || "Untitled Profile",
      location: body.location || "",
      phone: body.phone || "",
      email: body.email || "",
      portfolio: body.portfolio || "",
      yearsOfExperience: body.yearsOfExperience || 0,
      workExperience: body.workExperience || [],
      education: body.education || [],
      skills: body.skills || [],
      summary: body.summary || "",
    }).returning();
    return Response.json(profile, { status: 201 });
  }

  if (req.method === "PUT" && isIdRoute) {
    const body = await req.json();
    const [profile] = await db.update(profiles)
      .set({
        name: body.name,
        location: body.location,
        phone: body.phone,
        email: body.email,
        portfolio: body.portfolio,
        yearsOfExperience: body.yearsOfExperience,
        workExperience: body.workExperience,
        education: body.education,
        skills: body.skills,
        summary: body.summary,
        updatedAt: new Date(),
      })
      .where(and(eq(profiles.id, parseInt(profileId)), eq(profiles.sessionId, sessionId)))
      .returning();
    if (!profile) return new Response("Not found", { status: 404 });
    return Response.json(profile);
  }

  if (req.method === "DELETE" && isIdRoute) {
    await db.delete(profiles).where(
      and(eq(profiles.id, parseInt(profileId)), eq(profiles.sessionId, sessionId))
    );
    return new Response(null, { status: 204 });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: ["/api/profiles", "/api/profiles/:id"],
};
