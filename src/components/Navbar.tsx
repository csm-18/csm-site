import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: '#writing' },
  { label: 'Blog', href: '#blog' },
  { label: 'About', href: '#about' },
  { label: 'Quotes', href: '#quotes' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-sky-200/20 bg-[#08142b]/88 shadow-[0_8px_28px_-14px_rgba(2,8,26,0.9)] backdrop-blur-lg'
          : 'bg-gradient-to-b from-[#040a1a]/75 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2 rounded-md px-1 py-0.5 font-mono text-sm font-semibold tracking-wider text-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_10px_#7dd3fc] transition-transform duration-300 group-hover:scale-125" />
          <span>{PROFILE.handle}</span>
          <span className="text-sky-400/75">~</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded px-1 py-0.5 text-sm text-slate-200 transition-colors hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/35 bg-sky-400/15 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-50 transition-all hover:border-sky-200/60 hover:bg-sky-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200/25 bg-[#0c1d3e]/80 text-sky-100 backdrop-blur md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-b border-sky-200/20 bg-[#08142b]/96 px-6 pb-5 pt-2 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-slate-100 transition-colors hover:bg-sky-400/15 hover:text-sky-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-300/35 bg-sky-400/15 px-3 py-2.5 font-mono text-xs text-sky-50"
            >
              <Github className="h-3.5 w-3.5" />
              <span>github.com/csm-18</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
