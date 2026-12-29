import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { assets, navItems, schoolConfig } from '../config/school';
import { Container, buttonClass } from './Primitives';

const SECTION_IDS = navItems.map((item) => item.id);

function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

const desktopLinkClass = (active) =>
  `relative py-2 text-[15px] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-forest-700 after:transition-transform after:duration-200 ${
    active
      ? 'text-forest-800 after:scale-x-100'
      : 'text-ink-soft hover:text-forest-800 after:scale-x-0 hover:after:scale-x-100'
  }`;

const mobileLinkClass = (active) =>
  `block border-b border-mist-200 py-3.5 text-base font-medium transition-colors ${
    active ? 'text-forest-800' : 'text-ink-soft hover:text-forest-800'
  }`;

export function Header({ onApply }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-mist-200/70 bg-white/90 backdrop-blur">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6 lg:h-24">
        <a href="#home" className="shrink-0" aria-label={`${schoolConfig.fullName} — back to top`}>
          <img
            src={assets.logo}
            alt={schoolConfig.fullName}
            width={900}
            height={301}
            className="h-11 w-auto sm:h-12 lg:h-14"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? 'true' : undefined}
              className={desktopLinkClass(activeId === item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <button type="button" onClick={onApply} className={buttonClass('primary')}>
              Apply Now
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-mist-300 text-forest-800 transition-colors hover:bg-mist-100 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-mist-200 bg-white lg:hidden">
          <Container className="pb-6 pt-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? 'true' : undefined}
                className={mobileLinkClass(activeId === item.id)}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onApply();
              }}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-saffron-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-saffron-600 sm:hidden"
            >
              Apply Now
            </button>
          </Container>
        </nav>
      )}
    </header>
  );
}
