"use client";

import { useEffect, useRef } from "react";

interface TrailsMenuProps {
  open: boolean;
  visible: boolean;
  onClose: () => void;
  onNavigate: (to: string) => void;
}

const TRAILS_LINKS = [
  { num: "01", label: "Start", to: "/#top" },
  { num: "02", label: "Services", to: "/#services" },
  { num: "03", label: "Process", to: "/#process" },
  { num: "04", label: "Who we are", to: "/about" },
  { num: "05", label: "Our People", to: "/about#team" },
  { num: "06", label: "Enquire", to: "/enquire" },
];

export function TrailsMenu({ open, visible, onClose, onNavigate }: TrailsMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible, onClose]);

  return (
    <nav
      className={`trails-menu${open ? " is-open" : ""}`}
      id="trailsMenu"
      aria-label="Site trails"
      hidden={!visible}
    >
      <svg
        className="topo topo-menu"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#e2ffcc" strokeOpacity=".16">
          <path d="M-50 650 C200 520 320 700 560 560 S980 380 1250 470" />
          <path d="M-50 590 C210 460 340 640 570 500 S990 320 1250 410" />
          <path d="M-50 530 C220 400 360 580 580 440 S1000 260 1250 350" />
          <path d="M-50 470 C230 340 380 520 590 380 S1010 200 1250 290" />
          <path d="M-50 410 C240 280 400 460 600 320 S1020 140 1250 230" />
          <path d="M-50 350 C250 220 420 400 610 260 S1030 80 1250 170" />
        </g>
      </svg>
      <button
        ref={closeRef}
        className="btn btn-ghost trails-close"
        id="trailsClose"
        onClick={onClose}
      >
        Close ×
      </button>
      <p className="caption trails-kicker">Choose a trail — click to move</p>
      <ul className="trails-list">
        {TRAILS_LINKS.map((item) => (
          <li key={item.num}>
            <a
              href={item.to}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.to);
              }}
            >
              <span>{item.num}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="caption trails-foot">
        Hawkance event management
        <br />
        Your day, mapped end to end
      </p>
    </nav>
  );
}
