import { describe, expect, it } from "vitest";
import { validateContact } from "@/data/contact";
describe("Client-only contact validation", () => {
  it("requires a name, email and message", () => {
    expect(validateContact(" ", "visitor@example.com", "Hello")).toBe("required");
    expect(validateContact("Visitor", "", "Hello")).toBe("required");
    expect(validateContact("Visitor", "visitor@example.com", " ")).toBe("required");
  });
  it("rejects an invalid email address", () => {
    expect(validateContact("Visitor", "not-an-email", "Hello")).toBe("invalidEmail");
  });
  it("accepts a complete message for the visitor’s email app", () => {
    expect(validateContact("Visitor", "visitor@example.com", "Hello")).toBeNull();
  });
});
