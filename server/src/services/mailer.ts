import nodemailer from "nodemailer";
import { env, hasSmtpConfiguration } from "../config/env.js";

export type MailResult = { status: "sent" | "unconfigured" | "failed"; error?: string };

export async function notifyContact(name: string, email: string, project: string): Promise<MailResult> {
  if (!hasSmtpConfiguration()) return { status: "unconfigured" };

  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
  });

  try {
    await transport.sendMail({
      from: env.MAIL_FROM,
      to: env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nProject:\n${project}`,
    });
    return { status: "sent" };
  } catch (error) {
    console.error("Contact notification email failed:", error);
    return {
      status: "failed",
      error: error instanceof Error ? error.message.slice(0, 300) : "Unknown email delivery error.",
    };
  } finally {
    transport.close();
  }
}
