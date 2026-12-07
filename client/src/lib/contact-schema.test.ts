import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

describe("contactSchema", () => {
  it("trims valid contact details and accepts the honeypot when empty", () => {
    const result = contactSchema.safeParse({
      name: " Deepak ",
      email: " deepak@example.com ",
      project: " I need a business website. ",
      website: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Deepak");
      expect(result.data.email).toBe("deepak@example.com");
    }
  });

  it("rejects malformed email, short project details, and filled honeypots", () => {
    expect(contactSchema.safeParse({
      name: "D",
      email: "not-an-email",
      project: "Short",
      website: "https://spam.example",
    }).success).toBe(false);
  });
});
