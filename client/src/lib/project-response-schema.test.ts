import { describe, expect, it } from "vitest";
import { projects } from "@shared/projects";
import { projectListSchema } from "./project-response-schema";

describe("projectListSchema", () => {
  it("accepts project records returned from MongoDB", () => {
    const records = projects.map((project) => ({ ...project, _id: "mongo-id" }));
    const result = projectListSchema.safeParse(records);

    expect(result.success).toBe(true);
    if (result.success) expect(result.data).toHaveLength(8);
  });

  it("rejects malformed project accent colors", () => {
    const result = projectListSchema.safeParse([
      { ...projects[0], accent: "javascript:alert(1)" },
    ]);

    expect(result.success).toBe(false);
  });
});
