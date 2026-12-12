"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { analyzePassword, type StrengthLevel } from "@/lib/score";
import { formatCrackTime } from "@/lib/format";
import {
  AlertTriangle,
  Check,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  Sparkles,
  X,
} from "@/components/icons";

type BreachState =
  | { status: "idle" }
  | { status: "checking" }
  | { status: "clean" }
  | { status: "breached"; count: number }
  | { status: "error" };

const THEME: Record<
  StrengthLevel,
  { text: string; from: string; to: string; bar: string }
> = {
  "very-weak": {
    text: "text-rose-400",
    from: "#fb7185",
    to: "#e11d48",
    bar: "from-rose-500 to-rose-400",
  },
  weak: {
    text: "text-orange-400",
    from: "#fb923c",
    to: "#f97316",
    bar: "from-orange-500 to-amber-400",
  },
  fair: {
    text: "text-amber-300",
    from: "#fcd34d",
    to: "#f59e0b",
    bar: "from-amber-400 to-yellow-300",
  },
  strong: {
    text: "text-emerald-300",
    from: "#4ade80",
    to: "#22c55e",
    bar: "from-emerald-400 to-green-400",
  },
  excellent: {
    text: "text-cyan-300",
    from: "#34d399",
    to: "#06b6d4",
    bar: "from-emerald-400 via-cyan-400 to-sky-400",
  },
};

async function sha1Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-1", data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

function randomIndex(max: number): number {
  const buffer = new Uint32Array(1);
  crypto.getRandomValues(buffer);
  return buffer[0]! % max;
}

function generatePassword(): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  const digits = "23456789";
  const symbols = "!@#$%^&*-_=+?";
  const all = letters + digits + symbols;

  const chars = [
    letters[randomIndex(letters.length)]!,
    letters[randomIndex(letters.length)]!,
    digits[randomIndex(digits.length)]!,
    symbols[randomIndex(symbols.length)]!,
  ];

  while (chars.length < 20) {
    chars.push(all[randomIndex(all.length)]!);
  }

  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j]!, chars[i]!];
  }

  return chars.join("");
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.025] px-3.5 py-3">
      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-slate-200">{value}</p>
    </div>
  );
}

function BreachCard({
  state,
  hasPassword,
}: {
  state: BreachState;
  hasPassword: boolean;
}) {
  const base =
    "flex items-start gap-3 rounded-2xl border px-4 py-3.5 transition-colors";

  if (!hasPassword) {
    return (
      <div className={`${base} border-white/5 bg-white/[0.02]`}>
        <ShieldQuestion className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
        <div>
          <p className="text-sm font-medium text-slate-300">
            Breach check standing by
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
            Type a password to compare it with 800M+ credentials from known
            data breaches.
          </p>
        </div>
      </div>
    );
  }

  if (state.status === "checking") {
    return (
      <div className={`${base} border-white/5 bg-white/[0.02]`}>
        <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-cyan-300" />
        <div>
          <p className="text-sm font-medium text-slate-300">
            Checking known breaches…
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Only a 5-character hash prefix is leaving your browser.
          </p>
        </div>
      </div>
    );
  }

  if (state.status === "clean") {
    return (
      <div className={`${base} border-emerald-400/20 bg-emerald-400/[0.06]`}>
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
        <div>
          <p className="text-sm font-medium text-emerald-200">
            No match in known breaches
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-emerald-200/60">
            Clean — but breach data is never complete. Pair it with a password
            manager and 2FA.
          </p>
        </div>
      </div>
    );
  }

  if (state.status === "breached") {
    return (
      <div className={`${base} border-rose-400/25 bg-rose-400/[0.07]`}>
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
        <div>
          <p className="text-sm font-semibold text-rose-200">
            Seen in {state.count.toLocaleString()} breach
            {state.count === 1 ? "" : "es"}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-rose-200/70">
            This password is already public. Never reuse it — change it
            everywhere it is used.
          </p>
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className={`${base} border-amber-300/25 bg-amber-300/[0.07]`}>
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div>
          <p className="text-sm font-medium text-amber-200">
            Breach service unavailable
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-amber-200/60">
            The local strength score above still works perfectly. Try the breach
            check again shortly.
          </p>
        </div>
      </div>
    );
  }

  return null;
}

export default function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [breach, setBreach] = useState<BreachState>({ status: "idle" });
  const rangeCache = useRef<Map<string, Map<string, number>>>(new Map());

  const hasPassword = password.length > 0;
  const analysis = useMemo(() => analyzePassword(password), [password]);
  const theme = THEME[analysis.level];

  useEffect(() => {
    if (!hasPassword) {
      setBreach({ status: "idle" });
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void (async () => {
        setBreach({ status: "checking" });
        try {
          const hash = await sha1Hex(password);
          const prefix = hash.slice(0, 5);
          const suffix = hash.slice(5);

          let ranges = rangeCache.current.get(prefix);
          if (!ranges) {
            const response = await fetch("/api/breach", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ prefix }),
              signal: controller.signal,
            });

            if (!response.ok) throw new Error("Breach lookup failed");

            const text = await response.text();
            ranges = new Map<string, number>();
            for (const line of text.split(/\r?\n/)) {
              const [candidate, count] = line.split(":");
              if (candidate && count) {
                ranges.set(candidate.trim().toUpperCase(), Number(count));
              }
            }
            rangeCache.current.set(prefix, ranges);
          }

          if (controller.signal.aborted) return;

          const count = ranges.get(suffix) ?? 0;
          setBreach(
            count > 0 ? { status: "breached", count } : { status: "clean" },
          );
        } catch {
          if (!controller.signal.aborted) setBreach({ status: "error" });
        }
      })();
    }, 650);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [password, hasPassword]);

  const handleGenerate = useCallback(() => {
    setPassword(generatePassword());
    setVisible(true);
  }, []);

  return (
    <section
      id="checker"
      className="relative mx-auto w-full max-w-6xl scroll-mt-24 px-5 sm:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-9">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Test a password
            </h2>
            <p className="mt-0.5 text-sm text-slate-400">
              Nothing is stored. Scoring happens in this browser tab.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <Fingerprint className="h-3.5 w-3.5" />
            Local-first
          </span>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  id="password"
                  name="password"
                  type={visible ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Try one of your old passwords…"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-describedby="privacy-hint"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-slate-950/70 pl-12 pr-24 font-mono text-[15px] tracking-wide text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10"
                />
                <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setVisible((value) => !value)}
                    aria-label={visible ? "Hide password" : "Show password"}
                    aria-pressed={visible}
                    className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    {visible ? (
                      <EyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <Eye className="h-4.5 w-4.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleGenerate}
                    aria-label="Generate a strong password"
                    title="Generate a strong password"
                    className="grid h-9 w-9 place-items-center rounded-lg text-emerald-300 transition hover:bg-emerald-400/10 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <Sparkles className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${theme.bar} transition-all duration-500`}
                    style={{
                      width: `${hasPassword ? Math.max(analysis.score, 4) : 0}%`,
                    }}
                  />
                </div>
                <span
                  className={`min-w-16 text-right text-[11px] font-semibold uppercase tracking-wider ${
                    hasPassword ? theme.text : "text-slate-500"
                  }`}
                >
                  {hasPassword ? analysis.label : "Waiting"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {analysis.checks.map((check) => {
                const active = hasPassword && check.passed;
                return (
                  <div
                    key={check.id}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[13px] transition-colors ${
                      active
                        ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-200"
                        : "border-white/5 bg-white/[0.02] text-slate-400"
                    }`}
                  >
                    <span
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                        active
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-white/5 text-slate-500"
                      }`}
                    >
                      {active ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <X className="h-3 w-3" />
                      )}
                    </span>
                    {check.label}
                  </div>
                );
              })}
            </div>

            <div aria-live="polite">
              <BreachCard state={breach} hasPassword={hasPassword} />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="relative mx-auto h-48 w-48">
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                <circle
                  cx="100"
                  cy="100"
                  r="86"
                  fill="none"
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth="12"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="86"
                  fill="none"
                  stroke="url(#score-gradient)"
                  strokeWidth="12"
                  strokeLinecap={
                    hasPassword && analysis.score > 0 ? "round" : "butt"
                  }
                  pathLength={100}
                  strokeDasharray={`${hasPassword ? analysis.score : 0} 100`}
                  className="transition-[stroke-dasharray] duration-700 ease-out"
                />
                <defs>
                  <linearGradient
                    id="score-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={theme.from} />
                    <stop offset="100%" stopColor={theme.to} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className={`text-5xl font-bold tracking-tight ${
                    hasPassword ? "text-white" : "text-slate-600"
                  }`}
                >
                  {hasPassword ? analysis.score : "—"}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-500">
                  out of 100
                </span>
                <span
                  className={`mt-2 text-xs font-semibold ${
                    hasPassword ? theme.text : "text-slate-500"
                  }`}
                >
                  {hasPassword ? analysis.label : "Ready"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Stat
                label="Entropy"
                value={hasPassword ? `${analysis.entropyBits} bits` : "—"}
              />
              <Stat
                label="Crack time"
                value={
                  hasPassword ? formatCrackTime(analysis.crackTimeSeconds) : "—"
                }
              />
              <Stat
                label="Character pool"
                value={hasPassword ? String(analysis.poolSize) : "—"}
              />
              <Stat
                label="Patterns"
                value={
                  hasPassword
                    ? analysis.patterns.length > 0
                      ? String(analysis.patterns.length)
                      : "None"
                    : "—"
                }
              />
            </div>

            {hasPassword && analysis.patterns.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {analysis.patterns.map((pattern) => (
                  <span
                    key={pattern}
                    className="rounded-md border border-amber-300/20 bg-amber-300/10 px-2 py-0.5 text-[11px] font-medium text-amber-200"
                  >
                    {pattern}
                  </span>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                Fix it
              </div>
              <ul className="mt-3 space-y-2">
                {analysis.suggestions.map((suggestion) => (
                  <li
                    key={suggestion}
                    className="flex gap-2 text-[13px] leading-relaxed text-slate-300"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-300/70" />
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p
          id="privacy-hint"
          className="mt-6 flex items-start gap-2 border-t border-white/5 pt-4 text-xs leading-relaxed text-slate-500"
        >
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/70" />
          Breach checks use k-anonymity: your browser hashes the password with
          SHA-1 and sends only the first 5 characters of that hash. The full
          password never leaves this page.
        </p>
      </div>
    </section>
  );
}
