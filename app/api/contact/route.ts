import { Resend } from "resend";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { getServerEnv } from "@/lib/env";
import { checkRateLimit } from "@/lib/rate-limit";
import { readJsonBody } from "@/lib/read-json-body";
import { brand } from "@/lib/brand-config";

export const runtime = "nodejs";

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return request.headers.get("x-real-ip") ?? forwarded?.split(",").at(-1)?.trim() ?? "unknown";
}

export async function POST(request: Request) {
  const body = await readJsonBody(request, 16_384);
  if (!body.ok) {
    return NextResponse.json(
      {
        message:
          body.status === 413
            ? "Your message is too large."
            : "Please send a valid project enquiry.",
      },
      { status: body.status },
    );
  }
  const parsed = contactSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check your details and try again." },
      { status: 400 },
    );
  }
  if (parsed.data.website) {
    return NextResponse.json({ message: "Submission not accepted." }, { status: 400 });
  }

  const env = getServerEnv();
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    return NextResponse.json(
      { message: `Email delivery is not configured yet. Please write to ${brand.email}.` },
      { status: 503 },
    );
  }

  try {
    const rate = await checkRateLimit(`contact:${clientKey(request)}`, 5, "1 h");
    if (!rate.allowed) {
      return NextResponse.json(
        { message: "Too many notes. Please try again a little later." },
        { status: 429 },
      );
    }
  } catch (error) {
    console.error("Contact rate limit failed:", error);
    return NextResponse.json(
      { message: "We couldn't securely process this just now. Please try again later." },
      { status: 503 },
    );
  }

  const { name, email, project, budget } = parsed.data;
  const resend = new Resend(env.RESEND_API_KEY);
  try {
    const result = await resend.emails.send({
      from: env.CONTACT_FROM_EMAIL,
      to: env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New project note from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nBudget: ${budget}\n\nProject:\n${project}`,
    });
    if (result.error) {
      console.error("Contact email delivery failed:", result.error);
      return NextResponse.json(
        { message: `Your note couldn't be delivered. Please email ${brand.email}.` },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Contact email provider request failed:", error);
    return NextResponse.json(
      { message: `Your note couldn't be delivered. Please email ${brand.email}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ message: "Your note has been sent." }, { status: 200 });
}
