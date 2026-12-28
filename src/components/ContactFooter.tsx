import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-sky-300/20 bg-gradient-to-b from-[#091833] to-[#071328] pb-12 pt-24"
    >
      {/* Distant horizon glow mirroring the hero night sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#123066]/45 via-[#0b2048]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-44 w-[700px] -translate-x-1/2 rounded-full bg-sky-400/18 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="glass-panel reticle-card rounded-2xl p-8 sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
                06 // Professional Opportunities
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Open for professional opportunities.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#d2e2f8] sm:text-base">
                Available for remote software engineering roles, systems
                programming work, and open-source opportunities. For hiring
                inquiries or role details, reach out by email or LinkedIn.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-300/55 bg-sky-400/25 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-sky-200/80 hover:bg-sky-400/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Mail className="h-4 w-4" />
                <span>Email Inquiry</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-200/28 bg-[#0c1d3e]/85 px-4 py-2.5 font-mono text-xs text-sky-50 transition-all hover:border-sky-300/55 hover:bg-[#132c5c]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sky-300" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-sky-300" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-sky-200/18 pt-6 font-mono text-xs">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-sky-400/15 px-3.5 py-1.5 text-white transition-colors hover:border-sky-200/60 hover:bg-sky-400/25"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 text-sky-300" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/22 bg-[#0c1d3e]/80 px-3.5 py-1.5 text-slate-100 transition-colors hover:border-sky-300/45 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-sky-300" />
            </a>
            <a
              href={PROFILE.links.githubOrg}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/22 bg-[#0c1d3e]/80 px-3.5 py-1.5 text-slate-100 transition-colors hover:border-sky-300/45 hover:text-white"
            >
              <span>csm-clone-wars</span>
              <ArrowUpRight className="h-3 w-3 text-sky-300" />
            </a>
            <a
              href={PROFILE.links.devto}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/22 bg-[#0c1d3e]/80 px-3.5 py-1.5 text-slate-100 transition-colors hover:border-sky-300/45 hover:text-white"
            >
              <span>Dev.to</span>
              <ArrowUpRight className="h-3 w-3 text-sky-300" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 font-mono text-xs text-sky-100/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} <span className="text-white">csm</span>. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <a
            href="#top"
            className="text-sky-300 transition-colors hover:text-white"
          >
            ↑ back to sky
          </a>
        </div>
      </div>
    </footer>
  );
}
