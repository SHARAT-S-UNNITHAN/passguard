import { FEATURED_REPOS, PROFILE } from "@/lib/profile";
import {
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  MapPin,
  Star,
} from "@/components/icons";

function RepoCard({ repo }: { repo: (typeof FEATURED_REPOS)[number] }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-2xl border border-white/5 bg-white/[0.025] p-4 transition hover:-translate-y-0.5 hover:border-emerald-400/25 hover:bg-white/[0.04]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <FolderGit2 className="h-4 w-4 shrink-0 text-emerald-300" />
          <h4 className="truncate text-sm font-semibold text-white transition group-hover:text-emerald-200">
            {repo.name}
          </h4>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-600 transition group-hover:text-emerald-300" />
      </div>

      <p className="mt-2 text-xs leading-relaxed text-slate-400">
        {repo.description}
      </p>

      <div className="mt-auto flex items-center gap-3 pt-3 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: repo.color }}
          />
          {repo.language}
        </span>
        <span className="inline-flex items-center gap-1">
          <Star className="h-3 w-3" />
          {repo.stars}
        </span>
      </div>
    </a>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300/80">
          About the builder
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          The person behind PassGuard
        </h2>
        <p className="mt-4 text-slate-400">
          Security enthusiast, student, and builder of small tools that solve
          real problems.
        </p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50 p-6 backdrop-blur-xl">
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative flex items-center gap-4">
            <div className="relative">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={80}
                height={80}
                loading="lazy"
                className="h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10"
              />
              <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-slate-950 bg-emerald-400 text-slate-950">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 13 4 4L19 7" />
                </svg>
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-lg font-semibold text-white">
                {PROFILE.name}
              </h3>
              <p className="mt-0.5 text-sm text-emerald-300">{PROFILE.role}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </p>
            </div>
          </div>

          <p className="relative mt-5 text-sm leading-relaxed text-slate-400">
            {PROFILE.bio}
          </p>

          <div className="relative mt-5 flex flex-wrap gap-1.5">
            {PROFILE.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/5 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="relative mt-5 grid grid-cols-3 divide-x divide-white/5 rounded-xl border border-white/5 bg-white/[0.02] py-3 text-center">
            {PROFILE.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-base font-semibold text-white">{stat.value}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300/80">
              Now building
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              PassGuard — a privacy-first password strength &amp; breach
              checker, open source on GitHub.
            </p>
          </div>

          <div className="relative mt-5 flex flex-wrap gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-sky-400/20 bg-sky-400/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:border-sky-400/40 hover:bg-sky-400/15"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Popular repositories
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                A few projects from{" "}
                <span className="text-slate-400">@{PROFILE.handle}</span>
              </p>
            </div>
            <a
              href={`${PROFILE.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-300 transition hover:text-emerald-200"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {FEATURED_REPOS.map((repo) => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
