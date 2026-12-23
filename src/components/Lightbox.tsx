"use client";

import { useEffect, useRef } from "react";
import type { FieldNotePhoto } from "../types";

interface LightboxProps {
  photos: FieldNotePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onPlanEvent: (service: string) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  onPlanEvent,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (isOpen) {
      closeRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <div
      className={`lightbox${isOpen ? " is-open" : ""}`}
      id="lightbox"
      hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 48) {
          if (dx < 0) onNext();
          else onPrev();
        }
        touchStartX.current = null;
      }}
    >
      <button
        ref={closeRef}
        className="btn btn-ghost lightbox-close"
        id="lightboxClose"
        onClick={onClose}
      >
        Close ×
      </button>
      <figure className="lightbox-frame">
        {current && (
          <>
            <img id="lightboxImg" src={current.src} alt={current.alt} />
            <figcaption id="lightboxCaption">
              {current.label} — temporary image, replace with yours
            </figcaption>
          </>
        )}
      </figure>
      <div className="lightbox-nav">
        <button className="btn btn-ghost" id="lightboxPrev" onClick={onPrev}>
          ← Prev
        </button>
        <button
          className="btn btn-ghost"
          id="lightboxPlan"
          onClick={() => current && onPlanEvent(current.service)}
        >
          Plan this event →
        </button>
        <button className="btn btn-ghost" id="lightboxNext" onClick={onNext}>
          Next →
        </button>
      </div>
      <p className="caption lightbox-hint">Tap outside, press Esc, or swipe to move</p>
    </div>
  );
}
