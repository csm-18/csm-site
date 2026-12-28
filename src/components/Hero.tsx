import { ArrowDown, ArrowUpRight, Github, Linkedin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { StarfieldCanvas } from './StarfieldCanvas';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#040916]"
    >
      {/* Anime night sky + lone distant fields backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="./hero-night-sky.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom"
        />
        {/* Gentle left readability vignette that keeps the Milky Way and utility poles crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(3, 8, 22, 0.78) 0%, rgba(4, 10, 28, 0.52) 44%, rgba(4, 10, 28, 0.14) 76%, rgba(4, 10, 28, 0.22) 100%)',
          }}
        />
        {/* Smooth transition from the dark horizon fields into the brighter twilight-blue sections below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(3, 7, 18, 0.35) 0%, rgba(4, 9, 22, 0) 28%, rgba(4, 9, 22, 0) 70%, rgba(8, 20, 43, 0.85) 93%, #08142b 100%)',
          }}
        />
      </div>

      {/* Subtle twinkling starfield + occasional shooting star */}
      <StarfieldCanvas />

      {/* Main foreground content anchored on the left over open dark sky */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-center px-6 pb-24 pt-28 sm:px-8">
        <div className="max-w-2xl animate-fade-up">
          {/* Status badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-200/25 bg-[#081736]/60 px-3.5 py-1.5 font-mono text-xs text-sky-100 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#7dd3fc]" />
            <span>{PROFILE.availability}</span>
          </div>

          {/* Cool techy prompt line */}
          <p className="mb-3 flex items-center gap-2 font-mono text-sm text-sky-300/95">
            <Terminal className="h-3.5 w-3.5" />
            <span>
              <span className="text-sky-400/75">~/</span>whoami
              <span className="mx-2 text-sky-200/40">:</span>
              <span className="text-sky-50">{PROFILE.handle}</span>
              <span className="ml-1 inline-block h-3.5 w-[2px] translate-y-[2px] bg-sky-300 animate-cursor-blink" />
            </span>
          </p>

          {/* Wordmark headline */}
          <h1
            className="text-5xl font-bold tracking-tight text-white sm:text-7xl"
            style={{
              fontFamily: 'var(--font-display)',
              textShadow: '0 8px 32px rgba(2, 8, 26, 0.72)',
            }}
          >
            {PROFILE.handle}
            <span className="text-sky-300">.</span>
          </h1>

          <p className="mt-4 font-mono text-sm tracking-wide text-sky-200 sm:text-base">
            {PROFILE.tagline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100/92 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg border border-sky-300/50 bg-sky-400/25 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)] backdrop-blur-md transition-all hover:border-sky-200/80 hover:bg-sky-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>View Projects</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#writing"
              className="inline-flex items-center gap-2 rounded-lg border border-sky-200/25 bg-[#091a3d]/65 px-5 py-2.5 text-sm font-medium text-sky-50 backdrop-blur-md transition-all hover:border-sky-200/50 hover:bg-[#0f2654]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>Read Articles</span>
              <ArrowUpRight className="h-4 w-4 text-sky-300" />
            </a>
          </div>

          {/* Quiet social strip */}
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-200/90">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-200"
            >
              <Github className="h-3.5 w-3.5" />
              <span>csm-18</span>
            </a>
            <span className="text-sky-200/30">/</span>
            <a
              href={PROFILE.links.githubOrg}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-sky-200"
            >
              csm-clone-wars
            </a>
            <span className="text-sky-200/30">/</span>
            <a
              href={PROFILE.links.devto}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-sky-200"
            >
              dev.to/csm18
            </a>
            <span className="text-sky-200/30">/</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-200"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>linkedin</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-sky-100/75 transition-colors hover:text-white"
      >
        <span>scroll</span>
        <span className="h-6 w-px bg-gradient-to-b from-sky-300/85 to-transparent animate-float-slow" />
      </a>
    </section>
  );
}
