"use client";

import { useState, type CSSProperties } from "react";
import { Footer } from "../components/Footer";
import { useSite } from "../components/SiteShell";
import { TEAM_MEMBERS, VALUES } from "../data/siteData";

export function AboutPage() {
  const { navigate } = useSite();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main id="top" className="subpage">
      {/* ============ ABOUT / WHO WE ARE (light) ============ */}
      <section className="band band-light about" id="about" data-theme="light" data-chapter-name="about">
        <div className="band-head">
          <p className="caption reveal">04 — Who we are</p>
          <h2 className="display display-dark scrub reveal">
            New team.
            <br />
            Clear map.
          </h2>
        </div>
        <div className="about-cols">
          <p className="reveal">
            Hawkance is starting out, and we say so plainly. What we bring is obsessive planning:
            every vendor confirmed twice, every minute of the day written down, every backup plan
            named before it is needed.
          </p>
          <p className="reveal">
            Because we are new, you get the founders on your event personally — not handed down a
            chain. The people who plan it are the people standing at the venue on the day.
          </p>
        </div>

        <div className="values">
          {VALUES.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={item.number}
                className={`value-card reveal${isOpen ? " is-open" : ""}`}
              >
                <button
                  className="value-head"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="value-no">{item.number}</span>
                  <span className="value-name">{item.name}</span>
                  <span className="value-plus">+</span>
                </button>
                <div className="value-body" hidden={!isOpen}>
                  <p>{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============ TEAM / OUR PEOPLE (dark) ============ */}
      <section className="band band-dark team" id="team" data-theme="dark" data-chapter-name="team">
        <div className="band-head">
          <p className="caption reveal">05 — Our People</p>
          <h2 className="display display-mint scrub reveal">
            The people behind{" "}
            <br />
            your experience
          </h2>
          <p className="mono-small reveal">
            Placeholder portraits and names — the real founders&apos; photos go here.
          </p>
        </div>
        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <figure
              key={member.role}
              className="team-card reveal"
              style={{ "--rot": member.rotation } as CSSProperties}
            >
              <img loading="lazy" decoding="async" src={member.image} alt={member.alt} />
              <figcaption>
                <strong>{member.role}</strong>
                <span>{member.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Footer onNavigate={navigate} />
    </main>
  );
}
