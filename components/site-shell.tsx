'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent as ReactMouseEvent } from 'react';
import { ArrowDownRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { identity, navigation } from '@/lib/portfolio-data';

// sessionStorage does not change from outside this component, so there is nothing to subscribe to.
const subscribeToNothing = () => () => {};
const wasPromoDismissed = () => sessionStorage.getItem('promo-dismissed') === '1';

export function SiteNavigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [promoClosed, setPromoClosed] = useState(false);
  const dismissedEarlier = useSyncExternalStore(subscribeToNothing, wasPromoDismissed, () => false);
  const promoOpen = !promoClosed && !dismissedEarlier;
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeScrollTarget = useRef<string | null>(null);
  const activeScrollTimer = useRef<number | null>(null);

  const navigateToSection = useCallback((id: string, addHistory: boolean) => {
    const section = document.getElementById(id);
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.querySelector<HTMLElement>('.site-header');
    const headerOffset = (header?.offsetHeight ?? 72) + 10;
    const top = Math.max(0, window.scrollY + section.getBoundingClientRect().top - headerOffset);
    const hash = `#${id}`;

    setActiveSection(id);
    setIsOpen(false);
    activeScrollTarget.current = id;

    if (activeScrollTimer.current) window.clearTimeout(activeScrollTimer.current);
    activeScrollTimer.current = window.setTimeout(() => {
      activeScrollTarget.current = null;
    }, reducedMotion ? 0 : 900);

    if (addHistory && window.location.hash !== hash) {
      window.history.pushState({ section: id }, '', hash);
    }

    window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, []);

  const handleNavigationClick = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateToSection(id, true);
  };

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = anchor?.getAttribute('href');
      if (!anchor || !hash || hash === '#' || anchor.target === '_blank') return;

      const id = decodeURIComponent(hash.slice(1));
      if (!document.getElementById(id)) return;

      event.preventDefault();
      navigateToSection(id, true);
    };

    const onHistoryChange = () => {
      const id = decodeURIComponent(window.location.hash.slice(1)) || 'home';
      if (navigation.some((item) => item.id === id)) navigateToSection(id, false);
    };

    document.addEventListener('click', onDocumentClick);
    window.addEventListener('popstate', onHistoryChange);
    window.addEventListener('hashchange', onHistoryChange);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      window.removeEventListener('popstate', onHistoryChange);
      window.removeEventListener('hashchange', onHistoryChange);
      if (activeScrollTimer.current) window.clearTimeout(activeScrollTimer.current);
    };
  }, [navigateToSection]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (activeScrollTarget.current) return;

      const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 72;
      const activeLine = window.scrollY + headerHeight + Math.min(window.innerHeight * 0.28, 220);
      const current = [...navigation].reverse().find(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top + window.scrollY <= activeLine;
      });
      if (current) setActiveSection(current.id);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const dismissPromo = () => {
    setPromoClosed(true);
    sessionStorage.setItem('promo-dismissed', '1');
  };

  useEffect(() => {
    if (!isOpen) return;
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <>
      {promoOpen && (
        <div className="promo">
          <p className="promo-main">
            <span className="promo-text"><b>Joie Official</b> <span>is live, my latest freelance client website</span></span>
            <span className="promo-pill">New</span>
            <a className="promo-cta" href="https://joieofficial.com/" target="_blank" rel="noopener noreferrer">Visit site →</a>
          </p>
          <button className="promo-dismiss" type="button" aria-label="Dismiss announcement" onClick={dismissPromo}>×</button>
        </div>
      )}
      <header className="site-header" data-scrolled={isScrolled} data-promo={promoOpen}>
        <div className="glass glass-brand">
          <a className="brand" href="#home" aria-label={`${identity.name} — home`} onClick={(event) => handleNavigationClick(event, 'home')}>
            <span className="brand-mark" aria-hidden="true">EV</span>
            <span className="brand-name">{identity.name}</span>
          </a>

          <nav ref={menuRef} id="primary-navigation" aria-label="Primary navigation" className="site-nav" data-open={isOpen}>
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={(event) => handleNavigationClick(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="glass header-actions">
          <ThemeToggle />
          <a className="nav-resume" href={identity.resume} download>Résumé <ArrowDownRight aria-hidden="true" /></a>
          <Button
            ref={toggleRef}
            className="menu-toggle"
            variant="ghost"
            size="icon-lg"
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </header>
    </>
  );
}

export function RevealController() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('js');

    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return () => root.classList.remove('js');
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      root.classList.remove('js');
    };
  }, []);

  return null;
}
