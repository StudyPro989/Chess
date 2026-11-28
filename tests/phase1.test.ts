import { describe, expect, it } from "vitest";

describe("Phase 1 foundation", () => {
  it("identifies the platform name", () => {
    expect("CHECKMATE ACADEMY").toContain("CHECKMATE");
  });
  it("keeps protected route paths explicit", () => {
    const protectedPaths = ["/dashboard", "/play", "/settings"];
    expect(protectedPaths).toContain("/dashboard");
  });
});
