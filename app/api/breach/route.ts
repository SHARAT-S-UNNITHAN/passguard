import { NextResponse } from "next/server";

/**
 * Privacy-preserving breach lookup proxy.
 *
 * The browser hashes the password with SHA-1 and sends only the first five
 * hexadecimal characters. This route forwards that prefix to the Have I Been
 * Pwned "Pwned Passwords" range API and returns the matching hash suffixes.
 * The suffix comparison happens back in the browser, so this server (and the
 * upstream API) never learn the full hash — let alone the password.
 */

export const runtime = "nodejs";

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 30;

const buckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > MAX_REQUESTS_PER_WINDOW;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "local";
}

export async function POST(request: Request) {
  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const prefix =
    typeof payload === "object" && payload !== null && "prefix" in payload
      ? (payload as { prefix?: unknown }).prefix
      : undefined;

  if (typeof prefix !== "string" || !/^[0-9a-fA-F]{5}$/.test(prefix)) {
    return NextResponse.json(
      { error: "Expected a 5-character SHA-1 prefix." },
      { status: 400 },
    );
  }

  try {
    const upstream = await fetch(
      `https://api.pwnedpasswords.com/range/${prefix.toUpperCase()}`,
      {
        headers: {
          "Add-Padding": "true",
          "User-Agent": "PassGuard/1.0 (+https://github.com/SHARAT-S-UNNITHAN/passguard)",
        },
        next: { revalidate: 3600 },
      },
    );

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Breach service returned an unexpected response." },
        { status: 502 },
      );
    }

    const ranges = await upstream.text();

    return new NextResponse(ranges, {
      status: 200,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Breach service is unreachable right now." },
      { status: 502 },
    );
  }
}
