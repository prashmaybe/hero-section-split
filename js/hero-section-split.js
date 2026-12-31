/**
 * Boodoo Hero Section (Split) — Zero-dependency script.
 * Handles mobile nav collapse and dispatches CTA events.
 */

class HeroSectionSplit {
  constructor(element) {
    this.el = element;
    this.navToggle = element.querySelector('[data-split-nav-toggle]');
    this.navMenu = element.querySelector('#splitHeroNavbar');

    this._onNavToggle = () => {
      const open = this.navMenu?.classList.toggle('show');
      this.navToggle?.setAttribute('aria-expanded', String(Boolean(open)));
    };

    this._onCtaClick = (e) => {
      const cta = e.target.closest('[data-split-cta]');
      if (!cta) return;
      this.el.dispatchEvent(
        new CustomEvent('boodoo:hero-split-cta', {
          bubbles: true,
          detail: { action: cta.getAttribute('data-split-cta') },
        })
      );
    };

    this.navToggle?.addEventListener('click', this._onNavToggle);
    this.el.addEventListener('click', this._onCtaClick);
  }

  dispose() {
    this.navToggle?.removeEventListener('click', this._onNavToggle);
    this.el.removeEventListener('click', this._onCtaClick);
  }
}

function initHeroSectionSplits(root = document) {
  return Array.from(root.querySelectorAll('[data-boodoo="hero-section-split"]'), (n) => new HeroSectionSplit(n));
}

if (typeof window !== 'undefined') {
  window.HeroSectionSplit = HeroSectionSplit;
  window.initHeroSectionSplits = initHeroSectionSplits;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initHeroSectionSplits());
  } else {
    initHeroSectionSplits();
  }
}
