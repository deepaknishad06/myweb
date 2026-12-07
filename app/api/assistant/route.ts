import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerEnv } from "@/lib/env";
import { checkRateLimit } from "@/lib/rate-limit";
import { readJsonBody } from "@/lib/read-json-body";
import { brand } from "@/lib/brand-config";

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(12),
});

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return request.headers.get("x-real-ip") ?? forwarded?.split(",").at(-1)?.trim() ?? "unknown";
}

export async function POST(request: Request) {
  const env = getServerEnv();
  if (!env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      {
        message: `The portfolio assistant isn't configured yet. Email ${brand.email} and Deepak will help.`,
      },
      { status: 503 },
    );
  }
  const body = await readJsonBody(request, 32_768);
  if (!body.ok) {
    return NextResponse.json(
      {
        message:
          body.status === 413
            ? "Your chat is too long. Start a new conversation and try again."
            : "Please send a valid question.",
      },
      { status: body.status },
    );
  }
  const parsed = requestSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please send a shorter question and try again." },
      { status: 400 },
    );
  }

  try {
    const rate = await checkRateLimit(`assistant:${clientKey(request)}`, 12, "1 h");
    if (!rate.allowed) {
      return NextResponse.json(
        { message: "A quick breather, please. Try again in a little while." },
        { status: 429 },
      );
    }
  } catch (error) {
    console.error("Assistant rate limit failed:", error);
    return NextResponse.json(
      { message: `We couldn't securely process this just now. Please email ${brand.email}.` },
      { status: 503 },
    );
  }

  let upstream: Response;
  try {
    upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 700,
        stream: true,
        system: `You are a helpful portfolio assistant for Deepak Nishad, a MERN Stack and Full Stack Web Developer in Punjab, India. Deepak builds responsive websites, business web applications, CRM and management systems, SaaS products, and integrations including WhatsApp Cloud API. His skills include HTML5, CSS3, JavaScript, React.js, TypeScript, Node.js, Express.js, MongoDB, Mongoose, REST APIs, Git, Postman, Vite and npm. He completed a six-month MERN Stack Developer internship at Techcadd and is pursuing a BCA at Doaba College, Jalandhar (2023–2026). Be warm, concise and honest. Only describe project details included in the portfolio; do not invent client results, dates, guarantees or prices. Invite visitors to email ${brand.email} or WhatsApp ${brand.whatsapp} when they are ready to talk. Never request sensitive personal or payment information.`,
        messages: parsed.data.messages,
      }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch (error) {
    console.error("Assistant provider request failed:", error);
    return NextResponse.json(
      {
        message: `The assistant is having a moment. Please try again or email ${brand.email}.`,
      },
      { status: 502 },
    );
  }

  if (!upstream.ok || !upstream.body) {
    console.error("Assistant provider request failed:", upstream.status);
    return NextResponse.json(
      {
        message: `The assistant is having a moment. Please try again or email ${brand.email}.`,
      },
      { status: 502 },
    );
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
