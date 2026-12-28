"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterIndex } from "../components/ChapterIndex";
import { Footer } from "../components/Footer";
import { Lightbox } from "../components/Lightbox";
import { useSite } from "../components/SiteShell";
import { TopoTerrainCanvas } from "../components/TopoTerrainCanvas";
import { FIELD_NOTES_PHOTOS, ROUTE_STEPS, SERVICES } from "../data/siteData";
import type { ChapterId } from "../types";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS: ChapterId[] = ["top", "services", "process"];

export function HomePage() {
  const { currentChapter, navigate, setModalOpen } = useSite();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastFocusedCardRef = useRef<HTMLElement | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const zoomGateRef = useRef<HTMLElement>(null);
  const zoomFrameRef = useRef<HTMLElement>(null);
  const zoomImgRef = useRef<HTMLImageElement>(null);
  const zoomWordRef = useRef<HTMLHeadingElement>(null);
  const processSectionRef = useRef<HTMLElement>(null);
  const routeTrackRef = useRef<HTMLOListElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const trailDotRef = useRef<SVGCircleElement>(null);
  const processBarRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (heroRef.current && heroMediaRef.current && heroTitleRef.current) {
        gsap.to(heroMediaRef.current, {
          y: () => window.innerHeight * 0.28,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(heroTitleRef.current, {
          y: () => window.innerHeight * -0.12,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (zoomGateRef.current && zoomFrameRef.current && zoomImgRef.current && zoomWordRef.current) {
        ScrollTrigger.create({
          trigger: zoomGateRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const inset = 16 * (1 - progress);
            if (zoomFrameRef.current) {
              zoomFrameRef.current.style.clipPath = `inset(${inset}% ${inset * 1.4}% ${inset}% ${inset * 1.4}%)`;
            }
            if (zoomImgRef.current) {
              zoomImgRef.current.style.transform = `scale(${1.25 - progress * 0.25})`;
            }
            if (zoomWordRef.current) {
              zoomWordRef.current.style.opacity = String(1 - progress * 1.4);
              zoomWordRef.current.style.transform = `translateY(${progress * -60}px)`;
            }
          },
        });
      }

      if (
        processSectionRef.current &&
        routeTrackRef.current &&
        trailPathRef.current &&
        trailDotRef.current &&
        processBarRef.current
      ) {
        const trailPath = trailPathRef.current;
        const trailLength = trailPath.getTotalLength();

        ScrollTrigger.create({
          trigger: processSectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const pp = self.progress;
            if (routeTrackRef.current) {
              const travel = Math.max(
                0,
                routeTrackRef.current.scrollWidth - window.innerWidth + 80
              );
              routeTrackRef.current.style.transform = `translateX(${-travel * pp}px)`;
            }
            if (processBarRef.current) {
              processBarRef.current.style.width = `${pp * 100}%`;
            }
            if (trailDotRef.current) {
              const pt = trailPath.getPointAtLength(trailLength * pp);
              trailDotRef.current.setAttribute("cx", String(pt.x));
              trailDotRef.current.setAttribute("cy", String(pt.y));
            }
          },
        });
      }

      const stackCards = gsap.utils.toArray<HTMLElement>(".stack-card");
      stackCards.forEach((card, i) => {
        const next = stackCards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.92,
          y: -14,
          opacity: 0.75,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top top+=120",
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".scrub").forEach((title) => {
        gsap.fromTo(
          title,
          { x: 18 },
          {
            x: -18,
            ease: "none",
            scrollTrigger: {
              trigger: title,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const openLightbox = (index: number, el: HTMLElement) => {
    lastFocusedCardRef.current = el;
    setLightboxIndex(index);
    setModalOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setModalOpen(false);
    lastFocusedCardRef.current?.focus();
  }, [setModalOpen]);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + FIELD_NOTES_PHOTOS.length) % FIELD_NOTES_PHOTOS.length
    );
  }, []);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % FIELD_NOTES_PHOTOS.length
    );
  }, []);

  const chapterIdx = CHAPTERS.indexOf(currentChapter);
  const nextLabel = chapterIdx >= CHAPTERS.length - 1 ? "Meet the team →" : "Next chapter ↓";

  const handleNextChapter = () => {
    if (chapterIdx >= CHAPTERS.length - 1) {
      navigate("/about");
      return;
    }
    const next = CHAPTERS[chapterIdx + 1];
    navigate(next === "top" ? "/#top" : `/#${next}`);
  };

  return (
    <>
      <ChapterIndex currentChapter={currentChapter} onNavigate={navigate} />

      <main id="top">
        {/* ============ HERO ============ */}
        <section className="hero" id="hero" ref={heroRef} data-theme="dark" data-chapter-name="top">
          <div className="hero-media" id="heroMedia" ref={heroMediaRef}>
            <picture>
              <source media="(max-width: 760px)" srcSet="/assets/hero-collage-mobile.jpg" />
              <img
                src="/assets/hero-collage.jpg"
                alt="Collage of small celebrations: garden party at night, sage baby-shower table, lamp-lit dinner table and a set celebration table"
              />
            </picture>
          </div>
          <TopoTerrainCanvas />
          <svg
            className="topo topo-hero"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <g fill="none" stroke="#e2ffcc" strokeOpacity=".35">
              <circle cx="1150" cy="180" r="60" />
              <circle cx="1150" cy="180" r="120" />
              <circle cx="1150" cy="180" r="185" />
              <circle cx="1150" cy="180" r="255" />
              <circle cx="1150" cy="180" r="330" />
              <path
                d="M-40 760 C260 640 420 820 720 700 S1180 520 1480 610"
                strokeDasharray="2 7"
              />
            </g>
          </svg>

          <p className="caption hero-corner hero-corner-l">
            Est. for celebrations
            <br />
            Weddings / Fests / Corporate
          </p>
          <p className="caption hero-corner hero-corner-r">
            Temporary photos —
            <br />
            real events coming soon
          </p>

          <div className="hero-hotspots">
            <button
              className="hotspot magnetic"
              style={{ "--x": "16%", "--y": "34%" } as CSSProperties}
              onClick={() => navigate("/#services")}
            >
              <i />
              <span>Weddings</span>
            </button>
            <button
              className="hotspot magnetic"
              style={{ "--x": "72%", "--y": "26%" } as CSSProperties}
              onClick={() => navigate("/#services")}
            >
              <i />
              <span>Fests</span>
            </button>
            <button
              className="hotspot magnetic"
              style={{ "--x": "84%", "--y": "52%" } as CSSProperties}
              onClick={() => navigate("/#services")}
            >
              <i />
              <span>Corporate</span>
            </button>
          </div>

          <div className="hero-bottom">
            <p className="caption hero-kicker">We plan the day — you live it</p>
            <h1 className="display hero-title" id="heroTitle" ref={heroTitleRef}>
              <span className="wiggle-text">Hawkance</span>
            </h1>
            <div className="hero-meta">
              <p className="mono-small">
                An event-management field guide. Every celebration is a trail: a start point, a
                route, and a summit moment. We walk the whole route with you.
              </p>
              <a
                className="scroll-cue"
                href="/#statement"
                aria-label="Scroll to next section"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/#statement");
                }}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" />
                  <path
                    d="M12 6v11M7.5 12.5 12 17l4.5-4.5"
                    fill="none"
                    stroke="currentColor"
                  />
                </svg>
                <span>Scroll the trail</span>
              </a>
            </div>
          </div>
        </section>

        {/* ============ STATEMENT (light) ============ */}
        <section
          className="band band-light statement"
          id="statement"
          data-theme="light"
          data-chapter-name="top"
        >
          <p className="caption reveal">01 — The idea</p>
          <h2 className="display display-dark scrub reveal">
            We plan
            <br />
            the day.
            <br />
            <span className="mint-mark">You live it.</span>
          </h2>
          <div className="statement-cols">
            <p className="reveal">
              Hawkance is a new event-management team. No borrowed portfolio, no invented reviews —
              just a clear route from first idea to last song, planned in the open with you.
            </p>
            <p className="reveal">
              Venue, decor, food, music, vendors, timing, backup plans. One team holds the whole
              map, so on the day itself you are a guest at your own event.
            </p>
            <p className="caption reveal">
              Read this site like a field guide:
              <br />
              follow the trail, tap a marker,
              <br />
              jump to any chapter.
            </p>
          </div>
        </section>

        {/* ============ FIELD NOTES / TILTED CLUSTER (dark) ============ */}
        <section
          className="band band-dark fieldnotes"
          id="fieldnotes"
          data-theme="dark"
          data-chapter-name="services"
        >
          <div className="band-head">
            <p className="caption reveal">Field notes — the terrain</p>
            <h2 className="display display-mint scrub reveal">
              Where we
              <br />
              take you
            </h2>
          </div>
          <div className="cluster">
            {FIELD_NOTES_PHOTOS.map((photo, index) => (
              <figure
                key={photo.label}
                className="tilt-card reveal"
                style={{ "--rot": photo.rotation } as CSSProperties}
                tabIndex={0}
                role="button"
                aria-label={`View ${photo.label.toLowerCase()} photo larger`}
                onClick={(e) => openLightbox(index, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(index, e.currentTarget);
                  }
                }}
              >
                <img loading="lazy" decoding="async" src={photo.src} alt={photo.alt} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="22.5" fill="none" stroke="#e2ffcc" strokeWidth="1.5" />
                <path
                  d="M24 10v18M15 21l9 9 9-9"
                  fill="none"
                  stroke="#e2ffcc"
                  strokeWidth="1.5"
                />
                <path d="M14 38h20" stroke="#e2ffcc" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
          <p className="caption cluster-note reveal">
            Scattered like a logbook — tap any
            <br />
            framed photo to view it larger.
            <br />
            Your real event photos replace these.
          </p>
        </section>

        {/* ============ SERVICES (light) ============ */}
        <section
          className="band band-light services"
          id="services"
          data-theme="light"
          data-chapter-name="services"
        >
          <div className="band-head">
            <p className="caption reveal">02 — Services</p>
            <h2 className="display display-dark scrub reveal">
              What we
              <br />
              can plan
            </h2>
            <p className="mono-small reveal">
              Tap a service to start an enquiry with it already selected.
            </p>
          </div>
          <ul className="service-list">
            {SERVICES.map((service) => (
              <li key={service.number} className="reveal">
                <button
                  className="service-row"
                  onClick={() =>
                    navigate(`/enquire?service=${encodeURIComponent(service.serviceParam)}`)
                  }
                >
                  <span className="service-no">{service.number}</span>
                  <span className="service-name">{service.name}</span>
                  <span className="service-desc">{service.description}</span>
                  <span className="service-arrow">→</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* ============ STACKING CARDS: scroll-driven, each rises over the previous ============ */}
        <section
          className="band band-dark stack-section"
          id="signature"
          data-theme="dark"
          data-chapter-name="services"
          aria-label="The kind of days we love"
        >
          <div className="band-head">
            <p className="caption reveal">Signature styles</p>
            <h2 className="display display-mint scrub reveal">
              The kind of
              <br />
              days we love
            </h2>
            <p className="mono-small reveal">
              Keep scrolling — each day rises over the last. Tap a card to enquire.
            </p>
          </div>
          <div className="stack-cards">
            <button
              className="stack-card"
              onClick={() => navigate(`/enquire?service=${encodeURIComponent("Garden party")}`)}
              aria-label="Enquire about a garden party"
            >
              <img loading="lazy" decoding="async" src="/assets/small-garden-party.jpg" alt="Friends at a small garden party at night under string lights and bunting" />
              <span className="stack-card-shade" aria-hidden="true" />
              <span className="stack-card-text">
                <span className="caption">01 — Small celebrations</span>
                <span className="display stack-card-title">Garden Parties</span>
                <span className="mono-small">String lights, good food, your favourite people.</span>
              </span>
            </button>
            <button
              className="stack-card"
              onClick={() => navigate(`/enquire?service=${encodeURIComponent("Baby shower")}`)}
              aria-label="Enquire about a baby shower"
            >
              <img loading="lazy" decoding="async" src="/assets/small-baby-shower.jpg" alt="Sage green and white baby shower table with baby's breath flowers and candles" />
              <span className="stack-card-shade" aria-hidden="true" />
              <span className="stack-card-text">
                <span className="caption">02 — Small celebrations</span>
                <span className="display stack-card-title">Baby Showers</span>
                <span className="mono-small">Soft, sage and beautifully set.</span>
              </span>
            </button>
            <button
              className="stack-card"
              onClick={() => navigate(`/enquire?service=${encodeURIComponent("Dinner party")}`)}
              aria-label="Enquire about a dinner party"
            >
              <img loading="lazy" decoding="async" src="/assets/small-dinner-party.jpg" alt="Long dark-green dinner table with small lamps, neatly set for an intimate dinner party" />
              <span className="stack-card-shade" aria-hidden="true" />
              <span className="stack-card-text">
                <span className="caption">03 — Small celebrations</span>
                <span className="display stack-card-title">Dinner Parties</span>
                <span className="mono-small">Intimate tables, lamp-lit evenings.</span>
              </span>
            </button>
          </div>
        </section>

        {/* ============ ZOOM GATE ============ */}
        <section
          className="zoomgate"
          id="zoomgate"
          ref={zoomGateRef}
          data-theme="dark"
          data-chapter-name="process"
          aria-label="Enter the territory"
        >
          <div className="zoomgate-sticky">
            <figure className="zoomgate-frame" id="zoomFrame" ref={zoomFrameRef}>
              <img
                ref={zoomImgRef}
                loading="lazy"
                decoding="async"
                src="/assets/decor-table.jpg"
                alt="Temporary placeholder photo of event table decor"
              />
            </figure>
            <h2 className="display zoomgate-word" id="zoomWord" ref={zoomWordRef}>
              Enter the
              <br />
              territory
            </h2>
            <p className="caption zoomgate-note">Keep scrolling — the frame opens up</p>
          </div>
        </section>

        {/* ============ PROCESS: pinned horizontal trail ============ */}
        <section
          className="process-scroll"
          id="process"
          ref={processSectionRef}
          data-theme="dark"
          data-chapter-name="process"
          aria-labelledby="process-title"
        >
          <div className="process-stage">
            <div className="process-head">
              <p className="caption">03 — The route</p>
              <h2 className="display display-mint" id="process-title">
                Idea to
                <br />
                last song
              </h2>
              <p className="mono-small">
                Keep scrolling — the trail moves sideways. Four checkpoints, no surprises.
              </p>
            </div>

            <svg
              className="trail-svg"
              viewBox="0 0 1600 220"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                id="trailPath"
                ref={trailPathRef}
                d="M0 170 C260 60 460 210 760 110 C1060 10 1280 190 1600 80"
                fill="none"
                stroke="#e2ffcc"
                strokeWidth="3"
                strokeDasharray="12 12"
              />
              <circle
                id="trailDot"
                ref={trailDotRef}
                cx="0"
                cy="170"
                r="11"
                fill="#e2ffcc"
                stroke="#161b13"
                strokeWidth="3"
              />
            </svg>

            <ol className="route-track" id="routeTrack" ref={routeTrackRef}>
              {ROUTE_STEPS.map((step) => (
                <li key={step.title} className={`route-step ${step.tiltClass}`}>
                  <p className="step-marker">{step.marker}</p>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {step.isCta ? (
                    <a
                      className="btn btn-solid"
                      href="/enquire"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/enquire");
                      }}
                    >
                      Start an enquiry ↗
                    </a>
                  ) : (
                    <span className="step-coord">{step.coord}</span>
                  )}
                </li>
              ))}
            </ol>
            <p className="process-progress" aria-hidden="true">
              <span id="processBar" ref={processBarRef} />
            </p>
          </div>
        </section>

        <Footer onNavigate={navigate} />
      </main>

      <Lightbox
        photos={FIELD_NOTES_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrevPhoto}
        onNext={showNextPhoto}
        onPlanEvent={(service) => {
          setLightboxIndex(null);
          setModalOpen(false);
          navigate(`/enquire?service=${encodeURIComponent(service)}`);
        }}
      />

      <button className="next-chapter magnetic" id="nextChapter" onClick={handleNextChapter}>
        {nextLabel}
      </button>
    </>
  );
}
