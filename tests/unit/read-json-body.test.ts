import { describe, expect, it } from "vitest";
import { readJsonBody } from "../../lib/read-json-body";

describe("readJsonBody", () => {
  it("parses a bounded JSON request", async () => {
    const request = new Request("https://example.test/api", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: "hello" }),
    });

    await expect(readJsonBody(request, 100)).resolves.toEqual({
      ok: true,
      value: { message: "hello" },
    });
  });

  it("rejects oversized and malformed bodies", async () => {
    const largeRequest = new Request("https://example.test/api", {
      method: "POST",
      body: "x".repeat(20),
    });
    const invalidRequest = new Request("https://example.test/api", {
      method: "POST",
      body: "{invalid",
    });

    await expect(readJsonBody(largeRequest, 10)).resolves.toEqual({ ok: false, status: 413 });
    await expect(readJsonBody(invalidRequest, 100)).resolves.toEqual({ ok: false, status: 400 });
  });
});
