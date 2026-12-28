"use client";

import type { RefObject } from "react";

interface HeaderProps {
  onLight: boolean;
  trailsOpen: boolean;
  trailsBtnRef: RefObject<HTMLButtonElement | null>;
  onOpenTrails: () => void;
  onNavigate: (to: string) => void;
}

export function Header({
  onLight,
  trailsOpen,
  trailsBtnRef,
  onOpenTrails,
  onNavigate,
}: HeaderProps) {
  return (
    <header className={`site-header${onLight ? " on-light" : ""}`} id="siteHeader">
      <a
        className="wordmark"
        href="/#top"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("/#top");
        }}
      >
        <img className="wordmark-logo" src="/assets/hawkance-logo.png" alt="Hawkance logo" />
        <span className="wiggle-text">Hawkance</span>
      </a>
      <p className="header-note">
        Event management
        <br />
        Field guide — Vol. 01
      </p>
      <div className="header-actions">
        <button
          ref={trailsBtnRef}
          className="btn btn-ghost magnetic"
          id="trailsBtn"
          aria-haspopup="true"
          aria-expanded={trailsOpen}
          aria-controls="trailsMenu"
          onClick={onOpenTrails}
        >
          Show trails
        </button>
        <a
          className="btn btn-ghost magnetic"
          href="/enquire"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/enquire");
          }}
        >
          Enquire
        </a>
      </div>
    </header>
  );
}
