const YEAR_SECONDS = 31_557_600;

function round(value: number, digits: number): string {
  return value.toFixed(digits).replace(/\.0+$/, "");
}

/**
 * Turns a raw seconds estimate into a human sentence that is easy to scan.
 * The numbers get intentionally vague above ~10,000 years.
 */
export function formatCrackTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "practically forever";
  if (seconds < 1) return "instantly";
  if (seconds < 60) return `${Math.round(seconds)} second${Math.round(seconds) === 1 ? "" : "s"}`;

  if (seconds < 3_600) {
    const minutes = seconds / 60;
    return `${round(minutes, minutes < 10 ? 1 : 0)} minutes`;
  }
  if (seconds < 86_400) {
    const hours = seconds / 3_600;
    return `${round(hours, hours < 10 ? 1 : 0)} hours`;
  }
  if (seconds < YEAR_SECONDS) {
    const days = seconds / 86_400;
    return `${round(days, days < 10 ? 1 : 0)} days`;
  }

  const years = seconds / YEAR_SECONDS;
  if (years < 1_000) return `${round(years, years < 10 ? 1 : 0)} years`;
  if (years < 1_000_000) return `${round(years / 1_000, years < 10 ? 1 : 0)} thousand years`;
  if (years < 1e9) return `${round(years / 1e6, years < 10 ? 1 : 0)} million years`;
  if (years < 1e12) return `${round(years / 1e9, years < 10 ? 1 : 0)} billion years`;

  return "practically forever";
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
