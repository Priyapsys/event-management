import { useEffect } from "react";
import type { ChapterId } from "../types";

interface UseSiteEffectsOptions {
  routeKey: string;
  onThemeChange: (isLight: boolean) => void;
  onChapterChange?: (chapter: ChapterId) => void;
}

export function useSiteEffects({
  routeKey,
  onThemeChange,
  onChapterChange,
}: UseSiteEffectsOptions): void {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const themeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          onThemeChange(el.dataset.theme === "light");
          const chapter = el.dataset.chapterName as ChapterId | undefined;
          if (chapter && onChapterChange) {
            onChapterChange(chapter);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    document.querySelectorAll("[data-theme]").forEach((s) => themeObserver.observe(s));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const cleanups: Array<() => void> = [];
    if (window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.18;
          const dy = (e.clientY - r.top - r.height / 2) * 0.28;
          el.style.transform = `translate(${dx}px,${dy}px)`;
        };
        const onLeave = () => {
          el.style.transform = "";
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    return () => {
      themeObserver.disconnect();
      revealObserver.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [routeKey, onThemeChange, onChapterChange]);
}
