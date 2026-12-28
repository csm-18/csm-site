import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, Linkedin, Quote, X } from 'lucide-react';
import { PROFILE, QUOTES, type QuoteCard } from '../data/portfolio';

export function QuotesSection() {
  const [selected, setSelected] = useState<QuoteCard | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="quotes"
      className="relative night-grid border-t border-sky-300/20 bg-gradient-to-b from-[#091833] via-[#0d2147] to-[#091833] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-sky-400/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
              05 // Quotes from LinkedIn
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Quotes
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c8daf3] sm:text-base">
              A few original thoughts I shared on LinkedIn about building,
              persistence, and embracing uncertainty.
            </p>
          </div>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-300/35 bg-[#122854]/80 px-4 py-2 font-mono text-xs text-sky-50 transition-all hover:border-sky-200/65 hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Linkedin className="h-3.5 w-3.5 text-sky-300" />
            <span>More on LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {QUOTES.map((quote) => (
            <figure
              key={quote.id}
              className="glass-panel glass-panel-hover reticle-card group flex flex-col overflow-hidden rounded-xl"
            >
              <button
                type="button"
                onClick={() => setSelected(quote)}
                aria-label={`Open full view of quote: ${quote.title}`}
                className="relative aspect-video w-full overflow-hidden border-b border-sky-200/18 bg-[#08142b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-300"
              >
                <img
                  src={quote.image}
                  alt={quote.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-sky-200/30 bg-[#08142b]/80 px-2 py-1 font-mono text-[10px] text-sky-100 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  <span>Expand</span>
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                    <Quote className="h-3 w-3" />
                    <span>{quote.title}</span>
                  </div>
                  <blockquote className="mt-2.5 text-sm leading-relaxed text-[#dce9fb]">
                    &ldquo;{quote.text}&rdquo;
                  </blockquote>
                </div>

                <p className="mt-4 font-mono text-[11px] text-sky-200/80">
                  {PROFILE.handle} · LinkedIn
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox modal for full-resolution quote viewing */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040a1a]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-2xl border-sky-300/40"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close quote preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky-200/30 bg-[#08142b]/85 text-white backdrop-blur transition-colors hover:border-sky-200/70 hover:bg-sky-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <X className="h-4 w-4" />
            </button>

            <img
              src={selected.image}
              alt={selected.alt}
              className="aspect-video w-full object-contain bg-[#060f22]"
            />

            <div className="flex flex-col gap-2 border-t border-sky-200/18 bg-[#0b1b3a]/95 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#dce9fb]">
                &ldquo;{selected.text}&rdquo;
              </p>
              <span className="shrink-0 font-mono text-xs text-sky-300">
                {PROFILE.handle}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
