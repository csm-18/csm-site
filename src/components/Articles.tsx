import { useState } from 'react';
import { ArrowUpRight, Clock, Heart, Terminal } from 'lucide-react';
import { ARTICLES, PROFILE, type Article, type ArticleCategory } from '../data/portfolio';

const ARTICLE_FILTERS: { id: ArticleCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'c-cpp', label: 'C / C++' },
  { id: 'algorithms', label: 'Compilers & Algos' },
  { id: 'tools', label: 'Tools & Notes' },
  { id: 'story', label: 'Story' },
];

function ArticleCover({ article }: { article: Article }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (article.coverImage && !imgFailed) {
    return (
      <div className="relative aspect-[1000/420] w-full overflow-hidden border-b border-sky-200/18 bg-[#0f244c]">
        <img
          src={article.coverImage}
          alt={article.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1d3e]/55 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[1000/420] w-full flex-col justify-between overflow-hidden border-b border-sky-200/18 bg-gradient-to-br from-[#132d5e] via-[#0e234b] to-[#1a3c78] p-4">
      <div
        aria-hidden="true"
        className="night-grid pointer-events-none absolute inset-0 opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-sky-400/20 blur-2xl"
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200/85">
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-sky-300" />
          dev.to note
        </span>
        <span>#{article.tags[0] ?? 'tech'}</span>
      </div>
      <p
        className="relative line-clamp-1 font-mono text-sm font-semibold tracking-tight text-white/95"
      >
        {article.title}
      </p>
    </div>
  );
}

export function Articles() {
  const [active, setActive] = useState<ArticleCategory>('all');

  const visibleArticles =
    active === 'all'
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === active);

  return (
    <section
      id="writing"
      className="relative border-t border-sky-300/20 bg-gradient-to-b from-[#0b1b3a] via-[#10254f] to-[#0b1b3a] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/4 h-[380px] w-[520px] rounded-full bg-sky-400/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
              02 // Technical Writing
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Articles on Dev.to
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c8daf3] sm:text-base">
              Selected deep dives, notes, and learning logs covering C, C++,
              algorithms, compilers, and developer fundamentals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap gap-2"
          >
            {ARTICLE_FILTERS.map((tab) => {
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
                      ? 'border-sky-300/70 bg-sky-400/25 text-white'
                      : 'border-sky-200/22 bg-[#11254d]/70 text-slate-200 hover:border-sky-300/45 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-column article grid with Dev.to cover images */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <ArticleCover article={article} />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-sky-200/85">
                    <span>{article.date}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 text-sky-200">
                        <Heart className="h-3 w-3 text-sky-300" />
                        {article.reactions}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  <h3
                    className="mt-2.5 flex items-start justify-between gap-2 text-base font-semibold leading-snug text-white transition-colors group-hover:text-sky-200"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span>{article.title}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-300/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#d2e2f8]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-sky-200/20 bg-[#0b1b3a]/85 px-2 py-0.5 font-mono text-[10px] text-sky-100/90"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={PROFILE.links.devto}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-[#122854]/80 px-5 py-2 font-mono text-xs text-sky-50 transition-all hover:border-sky-200/65 hover:bg-sky-400/20"
          >
            <span>Browse all posts on dev.to/csm18</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
