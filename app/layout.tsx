import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://passguard.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PassGuard — Privacy-first password strength checker",
  description:
    "Score passwords locally, see exactly what makes them weak, and check 800M+ leaked credentials with k-anonymity. Your password never leaves the page.",
  keywords: [
    "password strength",
    "password checker",
    "pwned passwords",
    "have i been pwned",
    "cybersecurity",
    "privacy",
    "entropy",
  ],
  authors: [{ name: "Sharat S Unnithan" }],
  creator: "Sharat S Unnithan",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "PassGuard",
    title: "PassGuard — Privacy-first password strength checker",
    description:
      "Local password scoring, plain-language fixes, and breach checks that never see your password.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PassGuard — Privacy-first password strength checker",
    description:
      "Local password scoring, plain-language fixes, and breach checks that never see your password.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#04060b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="bg-grid absolute inset-0 opacity-70" />
          <div className="absolute -top-48 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[130px]" />
          <div className="absolute -left-56 top-[30rem] h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[130px]" />
          <div className="absolute -right-56 top-[62rem] h-[30rem] w-[30rem] rounded-full bg-indigo-500/10 blur-[130px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
        </div>
        {children}
      </body>
    </html>
  );
}
