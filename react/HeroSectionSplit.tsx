import React, { useState } from 'react';
import '../html/hero-section-split.css';

export interface HeroSectionSplitProps {
  onCtaClick?: (action: 'nav-contact' | 'contact' | 'learn-more') => void;
  className?: string;
}

export function HeroSectionSplit({ onCtaClick, className = '' }: HeroSectionSplitProps) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className={className || undefined}>
      <header className="border-bottom px-2 py-1">
        <nav className="navbar navbar-expand-lg p-0" aria-label="Primary navigation">
          <div className="d-flex align-items-center justify-content-between w-100">
            <a href="#top" className="navbar-brand m-0 d-inline-flex align-items-center gap-0.5 text-decoration-none text-body" aria-label="Home">
              <span className="boodoo-hero-split__brand-mark bg-dark text-white rounded-pill d-inline-flex align-items-center justify-content-center fw-bold fs-xs">G</span>
            </a>

            <button
              type="button"
              className="navbar-toggler btn btn-outline-secondary btn-sm d-lg-none"
              aria-controls="splitHeroNavbar"
              aria-expanded={navOpen}
              aria-label="Toggle navigation"
              onClick={() => setNavOpen((open) => !open)}
            >
              <i className="hi-menu fs-lg" aria-hidden="true" />
            </button>
          </div>

          <div id="splitHeroNavbar" className={`collapse navbar-collapse justify-content-lg-between gap-1 mt-1 mt-lg-0${navOpen ? ' show' : ''}`}>
            <ul className="navbar-nav d-flex flex-column flex-lg-row align-items-lg-center gap-1 mb-0 list-unstyled">
              <li className="nav-item">
                <a href="#home" className="nav-link p-0 text-decoration-none text-body fw-semibold fs-sm">Home</a>
              </li>
              <li className="nav-item">
                <a href="#popular" className="nav-link p-0 text-decoration-none text-muted fw-medium fs-sm">Popular</a>
              </li>
              <li className="nav-item">
                <a href="#featured" className="nav-link p-0 text-decoration-none text-muted fw-medium fs-sm">Featured</a>
              </li>
              <li className="nav-item">
                <a href="#downloads" className="nav-link p-0 text-decoration-none text-muted fw-medium fs-sm">Downloads</a>
              </li>
            </ul>

            <a
              href="#contact"
              className="btn btn-dark btn-sm rounded-pill px-2 fw-semibold text-nowrap mt-1 mt-lg-0"
              onClick={() => onCtaClick?.('nav-contact')}
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </nav>
      </header>

      <div className="row g-0">
        <div className="col-12 col-lg-6 d-flex flex-column justify-content-between">
          <div className="p-2 p-md-3 d-flex flex-column align-items-start gap-1">
            <h1 className="fs-4xl fw-bold mb-0">
              <span>Crafting Digital Experiences that Inspire</span>
            </h1>

            <p className="text-muted fs-md mb-0">
              <span>Creating dynamic digital solutions that elevate your brand and deliver measurable success</span>
            </p>

            <div className="d-flex flex-wrap gap-1 pt-0.5">
              <a href="#contact" className="btn btn-dark rounded-pill px-2 fw-semibold" onClick={() => onCtaClick?.('contact')}>
                <span>Get in Touch</span>
              </a>
              <a href="#learn-more" className="btn btn-outline-dark rounded-pill px-2 fw-semibold" onClick={() => onCtaClick?.('learn-more')}>
                <span>Learn More</span>
              </a>
            </div>
          </div>

          <div className="border-top">
            <div className="row g-0 text-center">
              <div className="col-4 p-1 border-end">
                <i className="hi-code fs-xl text-body" aria-hidden="true" />
                <p className="fs-xs text-muted mb-0 mt-0.5"><span>Development</span></p>
              </div>
              <div className="col-4 p-1 border-end">
                <i className="hi-star fs-xl text-body" aria-hidden="true" />
                <p className="fs-xs text-muted mb-0 mt-0.5"><span>Design</span></p>
              </div>
              <div className="col-4 p-1">
                <i className="hi-users fs-xl text-body" aria-hidden="true" />
                <p className="fs-xs text-muted mb-0 mt-0.5"><span>Marketing</span></p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6 border-top border-lg-top-0 border-lg-start bg-secondary-subtle">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
            alt="Creative team collaborating on a bright idea"
            className="boodoo-hero-split__media w-100 h-100 d-block"
          />
        </div>
      </div>
    </div>
  );
}

export default HeroSectionSplit;
