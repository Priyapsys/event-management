import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { TrailsMenu } from "./components/TrailsMenu";
import { useSiteEffects } from "./hooks/useSiteEffects";
import { AboutPage } from "./pages/AboutPage";
import { EnquirePage } from "./pages/EnquirePage";
import { HomePage } from "./pages/HomePage";
import type { ChapterId, RoutePath } from "./types";

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.toLowerCase().replace(/\/+$/, "");
  if (clean === "/about" || clean === "/about.html") return "/about";
  if (clean === "/enquire" || clean === "/enquire.html") return "/enquire";
  return "/";
}

const ROUTE_TITLES: Record<RoutePath, string> = {
  "/": "Hawkance — Event Management, Mapped Like a Trail",
  "/about": "Who we are — Hawkance",
  "/enquire": "Enquire — Hawkance",
};

export function App() {
  const [locationState, setLocationState] = useState(() => ({
    route: normalizeRoute(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }));
  const [onLight, setOnLight] = useState(false);
  const [currentChapter, setCurrentChapter] = useState<ChapterId>("top");
  const [trailsOpen, setTrailsOpen] = useState(false);
  const [trailsVisible, setTrailsVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [wipePhase, setWipePhase] = useState<"" | "wipe-in" | "wipe-out">("");

  const trailsBtnRef = useRef<HTMLButtonElement>(null);
  const wipingRef = useRef(false);

  useEffect(() => {
    document.title = ROUTE_TITLES[locationState.route];
  }, [locationState.route]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", trailsOpen || modalOpen);
  }, [trailsOpen, modalOpen]);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        route: normalizeRoute(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!locationState.hash) return;
    const id = locationState.hash.replace(/^#/, "");
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "auto" });
      }
    });
  }, [locationState.route, locationState.hash]);

  const handleThemeChange = useCallback((isLight: boolean) => {
    setOnLight(isLight);
  }, []);

  const handleChapterChange = useCallback((chapter: ChapterId) => {
    setCurrentChapter(chapter);
  }, []);

  useSiteEffects({
    routeKey: `${locationState.route}${locationState.search}`,
    onThemeChange: handleThemeChange,
    onChapterChange: handleChapterChange,
  });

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
      const targetRoute = normalizeRoute(url.pathname);
      const targetHash = url.hash;
      const targetSearch = url.search;
      const isSameRoute = targetRoute === locationState.route;

      const applyNavigation = () => {
        const nextUrl = `${targetRoute}${targetSearch}${targetHash}`;
        window.history.pushState(null, "", nextUrl);
        setLocationState({
          route: targetRoute,
          search: targetSearch,
          hash: targetHash,
        });

        if (targetHash) {
          requestAnimationFrame(() => {
            const el = document.getElementById(targetHash.slice(1));
            el?.scrollIntoView({ behavior: "auto" });
          });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      };

      if (reduceMotion || wipingRef.current) {
        if (isSameRoute && targetHash) {
          const el = document.getElementById(targetHash.slice(1));
          el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
          return;
        }
        applyNavigation();
        return;
      }

      wipingRef.current = true;
      setWipePhase("wipe-in");
      setTimeout(() => {
        applyNavigation();
        setWipePhase("wipe-out");
        setTimeout(() => {
          setWipePhase("");
          wipingRef.current = false;
        }, 480);
      }, 460);
    },
    [locationState.route, trailsVisible]
  );

  return (
    <>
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

      {locationState.route === "/" && (
        <HomePage
          currentChapter={currentChapter}
          onNavigate={navigate}
          onModalChange={setModalOpen}
        />
      )}
      {locationState.route === "/about" && <AboutPage onNavigate={navigate} />}
      {locationState.route === "/enquire" && (
        <EnquirePage search={locationState.search} onNavigate={navigate} />
      )}
    </>
  );
}
