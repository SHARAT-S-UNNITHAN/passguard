import About from "@/components/About";
import PasswordChecker from "@/components/PasswordChecker";
import {
  ArrowRight,
  Check,
  CheckCircle,
  Fingerprint,
  Github,
  Globe,
  Hash,
  Lock,
  ShieldCheck,
  ShieldKeyhole,
  Sparkles,
  Zap,
} from "@/components/icons";

const GITHUB_URL = "https://github.com/SHARAT-S-UNNITHAN/passguard";
const PROFILE_URL = "https://github.com/SHARAT-S-UNNITHAN";

const features = [
  {
    icon: Fingerprint,
    title: "Local-first scoring",
    body: "Entropy, pattern detection, and crack-time estimates run entirely in your browser. Nothing is uploaded, logged, or stored.",
  },
  {
    icon: ShieldCheck,
    title: "Breach-aware",
    body: "Cross-checks 800M+ leaked passwords through the Pwned Passwords API using k-anonymity — your password stays yours.",
  },
  {
    icon: Sparkles,
    title: "Feedback that helps",
    body: "No vague colored bar. PassGuard names the exact weakness — keyboard runs, years, repeated blocks — and tells you how to fix it.",
  },
  {
    icon: Zap,
    title: "Fast, free, no sign-up",
    body: "No accounts, no ads, no analytics. Open source under the MIT license and deployable in a couple of minutes.",
  },
];

const steps = [
  {
    icon: Hash,
    title: "Hash in the browser",
    body: "Your password is hashed with SHA-1 locally using the Web Crypto API. The plaintext never touches the network.",
  },
  {
    icon: Globe,
    title: "Send 5 characters",
    body: "Only the first five hex characters of the hash are sent to the breach service — one of 1,048,576 possible buckets.",
  },
  {
    icon: Lock,
    title: "Compare locally",
    body: "The response contains hashes in that bucket. Your browser checks the remaining suffix itself and reports the match count.",
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#04060b]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20">
            <ShieldKeyhole className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            PassGuard
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
          <a href="#checker" className="transition hover:text-white">
            Checker
          </a>
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#how" className="transition hover:text-white">
            How it works
          </a>
          <a href="#privacy" className="transition hover:text-white">
            Privacy
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </nav>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10 sm:px-4"
        >
          <Github className="h-4 w-4" />
          <span className="hidden sm:inline">Star on GitHub</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 text-center sm:px-8 sm:pt-28">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Privacy-first · Open source
      </span>

      <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
        Know exactly how{" "}
        <span className="text-gradient">strong your password</span> is.
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
        PassGuard scores passwords locally, explains every weakness in plain
        language, and checks 800M+ leaked credentials — without ever sending
        your password anywhere.
      </p>

      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="#checker"
          className="group inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
        >
          Check a password
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
        >
          <Github className="h-4 w-4" />
          View source
        </a>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-emerald-400" /> No tracking
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-emerald-400" /> No account needed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-emerald-400" /> MIT licensed
        </span>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/80">
          Why PassGuard
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Security advice you can actually trust
        </h2>
        <p className="mt-4 text-slate-400">
          Built around one rule: your password is none of our business.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group rounded-2xl border border-white/5 bg-white/[0.025] p-6 transition hover:border-emerald-400/20 hover:bg-white/[0.04]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
              <feature.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-white">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {feature.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
            Under the hood
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How a breach check works here
          </h2>
          <p className="mt-4 text-slate-400">
            Three steps. One of them leaves your browser — and it carries almost
            nothing.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-white/5 bg-slate-950/40 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                  <step.icon className="h-4.5 w-4.5" />
                </span>
                <span className="font-mono text-xs text-slate-500">
                  STEP {index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section
      id="privacy"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
    >
      <div className="grid gap-10 rounded-3xl border border-white/10 bg-slate-950/50 p-8 backdrop-blur-xl md:grid-cols-2 md:p-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/80">
            Privacy by design
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
            What we never see
          </h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Most “free password checkers” take your password and score it on a
            server. PassGuard can’t do that — the scoring code is shipped to your
            browser and runs locally.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            {[
              "Your password — never transmitted, never logged.",
              "Your full SHA-1 hash — only a 5-character prefix is sent.",
              "Your identity — no accounts, cookies, or analytics.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 font-mono text-xs leading-relaxed">
            <p className="text-slate-500"># in your browser</p>
            <p className="mt-1 break-all text-slate-300">
              SHA-1(<span className="text-emerald-300">&quot;hunter2&quot;</span>)
              ={" "}
              <span className="rounded bg-emerald-400/20 px-1 text-emerald-200">
                F3BBB
              </span>
              <span className="text-slate-500">
                D66A63D4BF1747940578EC3D0103530E21D
              </span>
            </p>
            <p className="mt-4 text-slate-500"># sent over the wire</p>
            <p className="mt-1">
              <span className="rounded bg-emerald-400/20 px-1 text-emerald-200">
                F3BBB
              </span>{" "}
              <span className="text-slate-500">→ api.pwnedpasswords.com</span>
            </p>
            <p className="mt-4 text-slate-500"># compared locally</p>
            <p className="mt-1 text-slate-300">
              suffix →{" "}
              <span className="text-emerald-300">0 matches ✓</span>
            </p>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">
            k-anonymity: the prefix maps to ~800 hashes, so nobody can tell
            which one is yours.
          </p>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.08] via-slate-950 to-cyan-400/[0.06] p-10 text-center">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />
        <h2 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Audit your old passwords in under a minute
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-sm text-slate-400">
          Check the ones you actually use, then move them into a password
          manager. It is the single highest-impact security upgrade most people
          can make.
        </p>
        <a
          href="#checker"
          className="relative mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
        >
          Run a check <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950">
                <ShieldKeyhole className="h-5 w-5" />
              </span>
              <span className="text-base font-semibold tracking-tight text-white">
                PassGuard
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              A privacy-first password strength and breach checker. Built as an
              open-source cybersecurity portfolio project.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <a href="#checker" className="transition hover:text-white">
                    Checker
                  </a>
                </li>
                <li>
                  <a href="#how" className="transition hover:text-white">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="transition hover:text-white">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition hover:text-white">
                    About me
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Project
              </h3>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    Source code
                  </a>
                </li>
                <li>
                  <a
                    href={`${GITHUB_URL}#readme`}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://haveibeenpwned.com/Passwords"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    Pwned Passwords
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Credits
              </h3>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  Designed &amp; built by{" "}
                  <a
                    href={PROFILE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 transition hover:text-emerald-300"
                  >
                    Sharat S Unnithan
                  </a>
                </li>
                <li>
                  Breach data by{" "}
                  <a
                    href="https://haveibeenpwned.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 transition hover:text-emerald-300"
                  >
                    Have I Been Pwned
                  </a>
                </li>
                <li>Next.js · Tailwind CSS · Vercel</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PassGuard · MIT License</p>
          <p>
            Educational tool. Use it on your own accounts and network only.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
        <PasswordChecker />
        <Features />
        <HowItWorks />
        <Privacy />
        <About />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
