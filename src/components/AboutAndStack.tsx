import { ArrowUpRight, Award, Cpu, Layers, Terminal } from 'lucide-react';
import { PROFILE, SKILLS } from '../data/portfolio';

const SKILL_ICONS = {
  lang: Cpu,
  os: Layers,
  tools: Terminal,
} as const;

export function AboutAndStack() {
  return (
    <section
      id="about"
      className="relative border-t border-sky-300/20 bg-gradient-to-b from-[#0b1b3a] via-[#0f244c] to-[#0b1b3a] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
          04 // About &amp; Stack
        </p>
        <h2
          className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Internals, Tools &amp; Craft
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Bio + cool minimal terminal card */}
          <div className="glass-panel reticle-card flex flex-col justify-between rounded-xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-1.5 border-b border-sky-200/18 pb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-300/55" />
                <span className="h-2.5 w-2.5 rounded-full bg-sky-300/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-sky-300/20" />
                <span className="ml-2 font-mono text-[11px] text-sky-200/80">
                  csm@linux: ~/profile
                </span>
              </div>

              <p className="font-mono text-xs text-sky-300">$ cat intro.txt</p>
              <p className="mt-3 text-sm leading-relaxed text-[#dce9fb] sm:text-[15px]">
                {PROFILE.bio}
              </p>
            </div>

            <div className="mt-6 space-y-2 border-t border-sky-200/18 pt-4 font-mono text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-sky-200/70">handle</span>
                <span className="text-white">{PROFILE.handle}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-sky-200/70">focus</span>
                <span className="text-right text-white">
                  Systems · CLI · Compilers
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-sky-200/70">status</span>
                <span className="text-right text-sky-300">
                  Open to remote roles &amp; OSS
                </span>
              </div>
            </div>
          </div>

          {/* Skills + Certificates */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-3">
              {SKILLS.map((group) => {
                const Icon = SKILL_ICONS[group.code];
                return (
                  <div key={group.group} className="glass-panel rounded-xl p-5">
                    <div className="flex items-center gap-2 text-sky-300">
                      <Icon className="h-4 w-4" />
                      <h3 className="font-mono text-xs uppercase tracking-wider text-white">
                        {group.group}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-[#dce9fb]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Certificate card */}
            {PROFILE.certificates.map((cert) => (
              <a
                key={cert.url}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="glass-panel glass-panel-hover group flex items-center justify-between gap-4 rounded-xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-300/35 bg-sky-400/15 text-sky-300">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      Certificate · {cert.issuer}
                    </p>
                    <h3 className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-sky-200 sm:text-base">
                      {cert.title}
                    </h3>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
