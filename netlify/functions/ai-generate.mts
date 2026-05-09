import type { Context } from "@netlify/functions";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

function buildResumePrompt(profile: Record<string, unknown>, jobDescription: string, action: string): string {
  const profileStr = JSON.stringify(profile, null, 2);
  if (action === "generate") {
    return `You are an expert resume writer and ATS optimization specialist.

Given this profile and job description, generate a tailored, ATS-optimized resume.

PROFILE:
${profileStr}

JOB DESCRIPTION:
${jobDescription}

Generate a complete, professional resume tailored to this job. Return a JSON object with these fields:
{
  "summary": "Professional summary paragraph (2-3 sentences)",
  "skills": ["skill1", "skill2", ...] (relevant skills from profile matching job, add suggested missing ones),
  "workExperience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "period": "Start – End",
      "location": "Location",
      "bullets": ["Achievement bullet 1", "Achievement bullet 2", "Achievement bullet 3"]
    }
  ],
  "education": [
    {
      "degree": "Degree Name",
      "institution": "School Name",
      "period": "Start – End"
    }
  ],
  "keywords": ["keyword1", "keyword2"] (important ATS keywords from job description),
  "atsScore": 85,
  "suggestions": ["Suggestion 1", "Suggestion 2"]
}

Return ONLY valid JSON, no markdown or explanation.`;
  }

  if (action === "optimize") {
    return `You are an ATS optimization expert. Analyze this resume profile against the job description and provide optimizations.

PROFILE:
${profileStr}

JOB DESCRIPTION:
${jobDescription}

Return a JSON object:
{
  "summary": "Optimized professional summary",
  "skills": ["updated skill list with missing skills added"],
  "workExperience": [optimized work experience with stronger action verbs and quantified achievements],
  "education": [same education],
  "keywords": ["matched keywords from job description"],
  "atsScore": 90,
  "suggestions": ["specific improvement suggestion 1", "specific improvement suggestion 2"]
}

Return ONLY valid JSON.`;
  }

  if (action === "cover-letter") {
    return `You are a professional cover letter writer.

PROFILE:
${profileStr}

JOB DESCRIPTION:
${jobDescription}

Write a compelling, personalized cover letter (3-4 paragraphs). Return a JSON object:
{
  "coverLetter": "Full cover letter text here..."
}

Return ONLY valid JSON.`;
  }

  return "";
}

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const { profile, jobDescription, action } = await req.json();

  if (!profile || !action) {
    return new Response("Missing profile or action", { status: 400 });
  }

  const prompt = buildResumePrompt(profile, jobDescription || "", action);

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";

  let result: Record<string, unknown>;
  try {
    result = JSON.parse(text);
  } catch {
    result = { raw: text };
  }

  return Response.json(result);
};

export const config = {
  path: "/api/ai-generate",
};
