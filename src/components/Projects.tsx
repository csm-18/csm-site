import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  FolderGit2,
  Github,
  Star,
} from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  MORE_PROJECTS,
  PROFILE,
  type ProjectCategory,
} from '../data/portfolio';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'systems', label: 'Systems & C' },
  { id: 'devtools', label: 'DevTools' },
  { id: 'cli', label: 'Linux CLI' },
  { id: 'languages', label: 'Languages & Algos' },
];

export function Projects() {
  const [active, setActive] = useState<ProjectCategory>('all');

  const visibleProjects =
    active === 'all'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((project) =>
          project.category.includes(active)
        );

  return (
    <section
      id="projects"
      className="relative night-grid border-t border-sky-300/20 bg-gradient-to-b from-[#08142b] via-[#0c1d3e] to-[#0a1834] py-24 sm:py-28"
    >
      {/* Luminous atmospheric blue glow pools for strong depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[920px] -translate-x-1/2 rounded-full bg-sky-500/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 h-[360px] w-[520px] rounded-full bg-blue-500/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
              01 // Selected Work
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Projects &amp; Tools
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c8daf3] sm:text-base">
              Curated open-source builds from{' '}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sky-300 underline decoration-sky-400/45 underline-offset-4 transition-colors hover:text-sky-100"
              >
                csm-18
              </a>{' '}
              and{' '}
              <a
                href={PROFILE.links.githubOrg}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sky-300 underline decoration-sky-400/45 underline-offset-4 transition-colors hover:text-sky-100"
              >
                csm-clone-wars
              </a>
              , focused on C tooling, Linux utilities, and language experiments.
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(tab.id)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    isSelected
                      ? 'border-sky-300/70 bg-sky-400/25 text-white shadow-[0_0_18px_-5px_rgba(56,189,248,0.65)]'
                      : 'border-sky-200/22 bg-[#11254d]/70 text-slate-200 hover:border-sky-300/45 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship projects grid (3x2 balanced) */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`glass-panel glass-panel-hover reticle-card flex flex-col rounded-xl p-6 ${
                project.featured ? 'border-sky-300/32' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {project.org && (
                    <span className="font-mono text-[11px] text-sky-300/90">
                      {project.org}/
                    </span>
                  )}
                  <h3
                    className="truncate text-lg font-semibold text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.name}
                  </h3>
                </div>

                {typeof project.stars === 'number' && project.stars > 0 && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-300/30 bg-sky-400/15 px-2.5 py-0.5 font-mono text-[11px] text-sky-100">
                    <Star className="h-3 w-3 text-sky-300" />
                    {project.stars}
                  </span>
                )}
              </div>

              <p className="mt-1.5 font-mono text-xs text-sky-200">
                {project.tagline}
              </p>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#d2e2f8]">
                {project.description}
              </p>

              {/* Language & tags */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.languageColor }}
                  />
                  {project.language}
                </span>
                <span className="text-sky-200/35">·</span>
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-sky-200/20 bg-[#0b1b3a]/85 px-2 py-0.5 font-mono text-[10px] text-sky-100/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action links */}
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-sky-200/18 pt-4 font-mono text-xs">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-sky-300"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source</span>
                </a>

                {project.secondaryRepoUrl && (
                  <a
                    href={project.secondaryRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-100 transition-colors hover:text-sky-300"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>{project.secondaryRepoLabel ?? 'Alt'}</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-300 transition-colors hover:text-white"
                  >
                    <span>{project.liveLabel ?? 'Live'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {project.articleUrl && (
                  <a
                    href={project.articleUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-sky-100/90 transition-colors hover:text-sky-300"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Write-up</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* More Open-Source & Experiments */}
        <div className="mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sky-300">
              // More Open-Source &amp; Experiments
            </h3>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-sky-100 transition-colors hover:text-sky-300"
            >
              <span>All repos</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_PROJECTS.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col justify-between rounded-lg border border-sky-200/20 bg-[#11254d]/65 px-4 py-4 transition-all hover:border-sky-300/45 hover:bg-[#173164]/75"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm font-medium text-white transition-colors hover:text-sky-300"
                    >
                      {item.name}
                    </a>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-sky-100/90">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: item.languageColor }}
                      />
                      {item.language}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#c8daf3]">
                    {item.description}
                  </p>
                </div>

                {item.liveUrl && (
                  <div className="mt-2.5 flex justify-end">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300 transition-colors hover:text-white"
                    >
                      <span>{item.name.includes('/') ? 'C port' : 'Visit'}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
