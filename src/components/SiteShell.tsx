"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { Header } from "./Header";
import { TrailsMenu } from "./TrailsMenu";
import type { ChapterId } from "../types";

interface SiteContextValue {
  currentChapter: ChapterId;
  navigate: (to: string) => void;
  setModalOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteShell");
  return ctx;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || "/";

  const [onLight, setOnLight] = useState(false);
  const [currentChapter, setCurrentChapter] = useState<ChapterId>("top");
  const [trailsOpen, setTrailsOpen] = useState(false);
  const [trailsVisible, setTrailsVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [wipePhase, setWipePhase] = useState<"" | "wipe-in" | "wipe-out">("");

  const trailsBtnRef = useRef<HTMLButtonElement>(null);
  const wipingRef = useRef(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", trailsOpen || modalOpen);
  }, [trailsOpen, modalOpen]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const themeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          setOnLight(el.dataset.theme === "light");
          const ch = el.dataset.chapterName as ChapterId | undefined;
          if (ch) setCurrentChapter(ch);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01 }
    );

    const observeAll = () => {
      document.querySelectorAll("[data-theme]").forEach((s) => themeObserver.observe(s));
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-in");
        } else {
          revealObserver.observe(el);
        }
      });
    };
    observeAll();

    const mutObserver = new MutationObserver(() => {
      observeAll();
    });
    mutObserver.observe(document.body, { childList: true, subtree: true });

    const cleanups: Array<() => void> = [];
    if (window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * 0.18,
            y: (e.clientY - r.top - r.height / 2) * 0.28,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });
        };
        const onLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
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
      mutObserver.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    }, 60);
    return () => clearTimeout(timer);
  }, [pathname]);

  const openTrails = useCallback(() => {
    setTrailsVisible(true);
    requestAnimationFrame(() => setTrailsOpen(true));
  }, []);

  const closeTrails = useCallback(() => {
    if (!trailsVisible) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTrailsOpen(false);
    setTimeout(() => {
      setTrailsVisible(false);
      trailsBtnRef.current?.focus();
    }, reduceMotion ? 0 : 350);
  }, [trailsVisible]);

  const navigate = useCallback(
    (to: string) => {
      if (trailsVisible) {
        setTrailsOpen(false);
        setTrailsVisible(false);
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const url = new URL(to, window.location.origin);
      const targetPath = url.pathname.replace(/\.html$/, "") || "/";
      const currentPath = pathname.replace(/\.html$/, "") || "/";
      const targetHash = url.hash;
      const fullTarget = `${targetPath}${url.search}${targetHash}`;

      const performNav = () => {
        if (targetPath === currentPath && !url.search) {
          if (targetHash) {
            document.getElementById(targetHash.slice(1))?.scrollIntoView({ behavior: "auto" });
          } else {
            window.scrollTo({ top: 0, behavior: "auto" });
          }
          return;
        }
        router.push(fullTarget);
      };

      if (reduceMotion || wipingRef.current) {
        if (targetPath === currentPath && targetHash) {
          document
            .getElementById(targetHash.slice(1))
            ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
          return;
        }
        performNav();
        return;
      }

      wipingRef.current = true;
      setWipePhase("wipe-in");
      setTimeout(() => {
        performNav();
        setWipePhase("wipe-out");
        setTimeout(() => {
          setWipePhase("");
          wipingRef.current = false;
        }, 480);
      }, 460);
    },
    [pathname, router, trailsVisible]
  );

  return (
    <SiteContext.Provider value={{ currentChapter, navigate, setModalOpen }}>
      <div className={`wipe${wipePhase ? ` ${wipePhase}` : ""}`} id="wipe" aria-hidden="true" />
      <Header
        onLight={onLight}
        trailsOpen={trailsOpen}
        trailsBtnRef={trailsBtnRef}
        onOpenTrails={openTrails}
        onNavigate={navigate}
      />
      <TrailsMenu
        open={trailsOpen}
        visible={trailsVisible}
        onClose={closeTrails}
        onNavigate={navigate}
      />
      {children}
    </SiteContext.Provider>
  );
}
