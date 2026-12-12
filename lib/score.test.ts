import { describe, expect, it } from "vitest";
import { analyzePassword, LEVEL_LABELS } from "./score";
import { formatCrackTime } from "./format";

describe("analyzePassword", () => {
  it("returns a neutral analysis for an empty password", () => {
    const result = analyzePassword("");
    expect(result.score).toBe(0);
    expect(result.label).toBe("—");
    expect(result.patterns).toEqual([]);
    expect(result.checks.every((check) => !check.passed)).toBe(true);
  });

  it("flags the most common passwords as very weak", () => {
    for (const password of ["password", "123456", "qwerty", "letmein"]) {
      const result = analyzePassword(password);
      expect(result.level).toBe("very-weak");
      expect(result.patterns).toContain("Common password");
      expect(result.crackTimeSeconds).toBeLessThan(1);
    }
  });

  it("detects variations built on common passwords", () => {
    const result = analyzePassword("Password123!");
    expect(result.level === "weak" || result.level === "fair").toBe(true);
    expect(result.patterns.some((pattern) => pattern.toLowerCase().includes("common"))).toBe(
      true,
    );
  });

  it("rewards long, varied passwords", () => {
    const result = analyzePassword("v7#Qm2$Lp9!zR4@x");
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.level).toBe("excellent");
    expect(result.patterns).toEqual([]);
  });

  it("rewards long passphrases", () => {
    const result = analyzePassword("correct-horse-battery-staple");
    expect(result.score).toBeGreaterThanOrEqual(60);
    expect(result.checks.find((check) => check.id === "length")?.passed).toBe(true);
  });

  it("penalises keyboard runs", () => {
    const result = analyzePassword("qwertyuiop1!");
    expect(result.patterns).toContain("Keyboard pattern");
    expect(result.level).not.toBe("excellent");
  });

  it("penalises repeated characters", () => {
    const result = analyzePassword("aaaaaaaaaaaa");
    expect(result.level).toBe("very-weak");
    expect(result.patterns).toContain("Almost no variety");
  });

  it("handles digits-only passwords", () => {
    const result = analyzePassword("4829105738");
    expect(result.patterns).toContain("Digits only");
    expect(result.score).toBeLessThan(60);
  });

  it("never exceeds a score of 100", () => {
    const result = analyzePassword("aB3!".repeat(20));
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.score).toBeGreaterThanOrEqual(0);
  });

  it("labels every level consistently", () => {
    const result = analyzePassword("N7$kQ2!vP9#zL4@xW");
    expect(result.label).toBe(LEVEL_LABELS[result.level]);
  });
});

describe("formatCrackTime", () => {
  it("describes instantaneous cracks", () => {
    expect(formatCrackTime(0.2)).toBe("instantly");
  });

  it("describes short and long windows", () => {
    expect(formatCrackTime(90)).toBe("1.5 minutes");
    expect(formatCrackTime(60 * 60 * 5)).toBe("5 hours");
    expect(formatCrackTime(60 * 60 * 24 * 12)).toBe("12 days");
    expect(formatCrackTime(31_557_600 * 3)).toBe("3 years");
  });

  it("stays readable at absurd scales", () => {
    expect(formatCrackTime(1e18)).toBe("32 billion years");
    expect(formatCrackTime(1e21)).toBe("practically forever");
  });
});
