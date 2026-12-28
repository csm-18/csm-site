import { ArrowUpRight, BookMarked, Github, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function BlogSection() {
  const { blog } = PROFILE;

  return (
    <section
      id="blog"
      className="relative night-grid border-t border-sky-300/20 bg-gradient-to-b from-[#091833] via-[#0e2249] to-[#0a1a37] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/2 h-[340px] w-[520px] -translate-y-1/2 rounded-full bg-sky-400/14 blur-[125px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="glass-panel reticle-card overflow-hidden rounded-2xl p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Copy & CTAs */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
                03 // Personal Blog
              </p>
              <h2
                className="mt-2 flex items-center gap-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span>{blog.name}</span>
              </h2>
              <p className="mt-2 font-mono text-sm text-sky-200">
                {blog.tagline}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#d2e2f8] sm:text-base">
                {blog.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded border border-sky-300/35 bg-sky-400/15 px-2.5 py-1 font-mono text-[11px] text-sky-100">
                  Built with {blog.stack}
                </span>
                {blog.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded border border-sky-200/20 bg-[#0b1b3a]/85 px-2.5 py-1 font-mono text-[11px] text-[#c8daf3]"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={blog.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-300/55 bg-sky-400/25 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)] transition-all hover:border-sky-200/80 hover:bg-sky-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <BookMarked className="h-4 w-4" />
                  <span>Visit Blog</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={blog.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-200/25 bg-[#0b1b3a]/80 px-4 py-2.5 font-mono text-xs text-sky-100 transition-all hover:border-sky-300/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source Repo</span>
                </a>
              </div>
            </div>

            {/* Clean techy browser preview card */}
            <div className="lg:col-span-5">
              <a
                href={blog.url}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-xl border border-sky-300/28 bg-[#0b1a38]/90 shadow-[0_20px_50px_-24px_rgba(2,8,26,0.95)] transition-all hover:border-sky-200/60"
              >
                {/* Fake browser bar */}
                <div className="flex items-center gap-2 border-b border-sky-200/18 bg-[#122854]/85 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-300/55" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-300/35" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-300/20" />
                  <div className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded bg-[#08152e]/85 px-2.5 py-1 font-mono text-[11px] text-sky-200/90">
                    <Globe className="h-3 w-3 shrink-0 text-sky-300" />
                    <span className="truncate">{blog.domain}</span>
                  </div>
                </div>

                {/* Inner visual preview */}
                <div className="relative p-6">
                  <div
                    aria-hidden="true"
                    className="night-grid pointer-events-none absolute inset-0 opacity-75"
                  />
                  <div className="relative space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300">
                      $ astro build --static
                    </p>
                    <p
                      className="text-xl font-bold text-white transition-colors group-hover:text-sky-200"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {blog.name}
                    </p>
                    <p className="text-xs leading-relaxed text-[#c8daf3]">
                      {blog.tagline}
                    </p>
                    <div className="space-y-2 pt-2">
                      <div className="h-2 w-4/5 rounded-full bg-sky-300/25" />
                      <div className="h-2 w-3/5 rounded-full bg-sky-300/18" />
                      <div className="h-2 w-2/3 rounded-full bg-sky-300/12" />
                    </div>
                    <div className="flex items-center justify-end pt-2 font-mono text-[11px] text-sky-300">
                      <span>Open site</span>
                      <ArrowUpRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
