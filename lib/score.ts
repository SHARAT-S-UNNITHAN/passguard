import { COMMON_PASSWORDS, COMMON_WORDS } from "./common-passwords";

export type StrengthLevel = "very-weak" | "weak" | "fair" | "strong" | "excellent";

export interface CheckResult {
  id: string;
  label: string;
  passed: boolean;
}

export interface Analysis {
  /** 0–100, derived from the adjusted entropy estimate. */
  score: number;
  level: StrengthLevel;
  label: string;
  entropyBits: number;
  poolSize: number;
  crackTimeSeconds: number;
  checks: CheckResult[];
  suggestions: string[];
  patterns: string[];
}

export const LEVEL_LABELS: Record<StrengthLevel, string> = {
  "very-weak": "Very weak",
  weak: "Weak",
  fair: "Fair",
  strong: "Strong",
  excellent: "Excellent",
};

/** Offline attack reference: a modern GPU rig testing a fast hash. */
const GUESSES_PER_SECOND = 1e10;

const KEYBOARD_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890"];

function hasSequentialRun(value: string): boolean {
  let run = 1;
  for (let i = 1; i < value.length; i += 1) {
    const diff = value.charCodeAt(i) - value.charCodeAt(i - 1);
    if (diff === 1 || diff === -1) {
      run += 1;
      if (run >= 3) return true;
    } else {
      run = 1;
    }
  }
  return false;
}

function hasKeyboardWalk(value: string): boolean {
  const lower = value.toLowerCase();
  for (const row of KEYBOARD_ROWS) {
    for (let i = 0; i + 3 <= row.length; i += 1) {
      const walk = row.slice(i, i + 3);
      const reversed = [...walk].reverse().join("");
      if (lower.includes(walk) || lower.includes(reversed)) return true;
    }
  }
  return false;
}

function levelForScore(score: number): StrengthLevel {
  if (score < 20) return "very-weak";
  if (score < 40) return "weak";
  if (score < 60) return "fair";
  if (score < 80) return "strong";
  return "excellent";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function baseScores(): CheckResult[] {
  return [
    { id: "length", label: "At least 12 characters", passed: false },
    { id: "case", label: "Upper & lowercase", passed: false },
    { id: "digit", label: "Contains a number", passed: false },
    { id: "symbol", label: "Contains a symbol", passed: false },
    { id: "pattern", label: "No common patterns", passed: false },
  ];
}

export function analyzePassword(password: string): Analysis {
  if (password.length === 0) {
    return {
      score: 0,
      level: "very-weak",
      label: "—",
      entropyBits: 0,
      poolSize: 0,
      crackTimeSeconds: 0,
      checks: baseScores(),
      suggestions: ["Start typing to see a live, local analysis."],
      patterns: [],
    };
  }

  const length = password.length;
  const lower = password.toLowerCase();
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9\s]/.test(password);
  const hasSpace = /\s/.test(password);
  const hasUnicode = /[^\x00-\x7F]/.test(password);

  let poolSize =
    (hasLower ? 26 : 0) +
    (hasUpper ? 26 : 0) +
    (hasDigit ? 10 : 0) +
    (hasSymbol ? 33 : 0) +
    (hasSpace ? 1 : 0) +
    (hasUnicode ? 100 : 0);
  if (poolSize === 0) poolSize = 26;

  let entropy = length * Math.log2(poolSize);

  const patterns: string[] = [];
  const addPattern = (name: string) => {
    if (!patterns.includes(name)) patterns.push(name);
  };

  // Obvious choices first.
  const stripped = lower.replace(/[\d!@#$%^&*._\-+]+$/g, "");
  const isExactCommon = COMMON_PASSWORDS.has(lower);
  const containsCommonPassword =
    !isExactCommon && stripped.length >= 4 && COMMON_PASSWORDS.has(stripped);
  const containsCommonWord = COMMON_WORDS.some((word) => lower.includes(word));

  if (isExactCommon) {
    entropy = Math.min(entropy, 6);
    addPattern("Common password");
  } else if (containsCommonPassword) {
    entropy = Math.min(entropy - 12, 40);
    addPattern("Built on a common password");
  } else if (containsCommonWord) {
    entropy = Math.min(entropy - 10, 45);
    addPattern("Common word");
  }

  const uniqueChars = new Set(password).size;
  if (uniqueChars <= 2) {
    entropy = Math.min(entropy, 8);
    addPattern("Almost no variety");
  }
  if (/^(.)\1+$/.test(password)) {
    entropy = Math.min(entropy, 4);
    addPattern("Repeated character");
  }
  if (/(.)\1{2,}/.test(password)) {
    entropy -= 8;
    addPattern("Repeated characters");
  }
  if (/(.{2,5})\1+/.test(password)) {
    entropy = Math.min(entropy - 6, 50);
    addPattern("Repeated block");
  }
  if (hasKeyboardWalk(password)) {
    entropy = Math.min(entropy - 8, 45);
    addPattern("Keyboard pattern");
  }
  if (hasSequentialRun(password)) {
    entropy = Math.min(entropy - 6, 55);
    addPattern("Sequential characters");
  }
  if (/(19|20)\d{2}/.test(password)) {
    entropy -= 4;
    addPattern("Looks like a year");
  }
  if (/^\d+$/.test(password)) {
    entropy = Math.min(entropy, 42);
    addPattern("Digits only");
  }
  if (length < 8) {
    entropy *= 0.55;
  }

  entropy = clamp(entropy, 0, 140);

  const checks: CheckResult[] = [
    { id: "length", label: "At least 12 characters", passed: length >= 12 },
    { id: "case", label: "Upper & lowercase", passed: hasLower && hasUpper },
    { id: "digit", label: "Contains a number", passed: hasDigit },
    { id: "symbol", label: "Contains a symbol", passed: hasSymbol },
    { id: "pattern", label: "No common patterns", passed: patterns.length === 0 },
  ];

  const suggestions: string[] = [];
  if (isExactCommon) {
    suggestions.push("This is one of the most-used passwords on the internet. Pick something unique.");
  }
  if (length < 12) {
    suggestions.push("Use at least 12 characters — length beats complexity.");
  }
  if (!(hasLower && hasUpper)) {
    suggestions.push("Mix uppercase and lowercase letters.");
  }
  if (!hasDigit) suggestions.push("Add at least one number.");
  if (!hasSymbol) suggestions.push("Add a symbol such as ! ? # or &.");
  if (patterns.length > 0) {
    suggestions.push(
      "Avoid names, dates, keyboard runs, and common words. Four random words work well.",
    );
  }
  if (suggestions.length === 0) {
    suggestions.push("Strong and well structured. Store it in a password manager.");
  }

  const score = Math.round(clamp(entropy, 0, 100));
  const guesses = Math.pow(2, entropy) / 2;
  const crackTimeSeconds = guesses / GUESSES_PER_SECOND;

  return {
    score,
    level: levelForScore(score),
    label: LEVEL_LABELS[levelForScore(score)],
    entropyBits: Math.round(entropy * 10) / 10,
    poolSize,
    crackTimeSeconds,
    checks,
    suggestions: suggestions.slice(0, 4),
    patterns,
  };
}

export function weaknessCount(analysis: Analysis): number {
  return analysis.checks.filter((check) => !check.passed).length;
}
