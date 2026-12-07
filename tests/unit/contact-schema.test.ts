import { describe, expect, it } from "vitest";
import { contactSchema } from "../../lib/contact-schema";

describe("contactSchema", () => {
  it("accepts a complete, bounded project enquiry", () => {
    const result = contactSchema.safeParse({
      name: "Riley Hart",
      email: "riley@example.com",
      project: "We are planning a new digital storefront this quarter.",
      budget: "50k-1l",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects malformed email, unsupported budget and a filled honeypot", () => {
    const result = contactSchema.safeParse({
      name: "Riley Hart",
      email: "not-an-email",
      project: "We are planning a new digital storefront this quarter.",
      budget: "unlimited",
      website: "https://spam.example",
    });

    expect(result.success).toBe(false);
  });

  it("rejects project notes that exceed the input limit", () => {
    const result = contactSchema.safeParse({
      name: "Riley Hart",
      email: "riley@example.com",
      project: "x".repeat(3001),
      budget: "50k-1l",
    });

    expect(result.success).toBe(false);
  });
});
