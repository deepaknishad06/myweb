import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact.js";
describe("server contact schema", () => {
    it("rejects a contact that fails validation or fills the anti-spam field", () => {
        expect(contactSchema.safeParse({
            name: "A",
            email: "invalid",
            project: "Too short",
            website: "bot",
        }).success).toBe(false);
    });
    it("normalizes whitespace before persistence", () => {
        const result = contactSchema.safeParse({
            name: " Deepak ",
            email: " deepak@example.com ",
            project: " I would like to discuss a new project. ",
            website: "",
        });
        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.name).toBe("Deepak");
            expect(result.data.project).toBe("I would like to discuss a new project.");
        }
    });
});
