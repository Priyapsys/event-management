"use client";

import type { ChapterId } from "../types";

interface ChapterIndexProps {
  currentChapter: ChapterId;
  onNavigate: (to: string) => void;
}

const CHAPTER_LINKS: Array<{ label: string; to: string; chapter?: ChapterId }> = [
  { label: "Start", to: "/#top", chapter: "top" },
  { label: "Services", to: "/#services", chapter: "services" },
  { label: "Process", to: "/#process", chapter: "process" },
  { label: "About", to: "/about" },
  { label: "Enquire", to: "/enquire" },
];

export function ChapterIndex({ currentChapter, onNavigate }: ChapterIndexProps) {
  return (
    <nav className="chapter-index" aria-label="Chapters">
      {CHAPTER_LINKS.map((item) => {
        const isActive = item.chapter !== undefined && item.chapter === currentChapter;
        return (
          <a
            key={item.label}
            href={item.to}
            className={isActive ? "is-active" : undefined}
            aria-label={item.label}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.to);
            }}
          >
            <i />
            <em>{item.label}</em>
          </a>
        );
      })}
    </nav>
  );
}
