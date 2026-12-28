"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Footer } from "../components/Footer";
import { useSite } from "../components/SiteShell";
import { BUDGET_OPTIONS, EVENT_TYPE_OPTIONS } from "../data/siteData";
import type { EnquiryFormState } from "../types";

export function EnquirePage() {
  const { navigate } = useSite();
  const [formState, setFormState] = useState<EnquiryFormState>({
    name: "",
    contact: "",
    eventType: EVENT_TYPE_OPTIONS[0],
    date: "",
    city: "",
    guests: "",
    budget: BUDGET_OPTIONS[0],
    notes: "",
  });
  const [status, setStatus] = useState("");
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const syncService = () => {
      const wanted = new URLSearchParams(window.location.search).get("service");
      if (wanted && EVENT_TYPE_OPTIONS.includes(wanted)) {
        setFormState((prev) => ({ ...prev, eventType: wanted }));
      }
    };
    syncService();
    window.addEventListener("popstate", syncService);
    return () => window.removeEventListener("popstate", syncService);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.contact.trim()) {
      setStatus("Please add your name and phone number so we can reply.");
      return;
    }
    setStatus("");
    const summary = [
      "Hello Hawkance, I would like to plan an event.",
      `Name: ${formState.name}`,
      `Phone: ${formState.contact}`,
      `Event type: ${formState.eventType}`,
      `Date: ${formState.date || "Not fixed yet"}`,
      `City / venue: ${formState.city || "—"}`,
      `Guests: ${formState.guests || "—"}`,
      `Budget: ${formState.budget}`,
      `Notes: ${formState.notes || "—"}`,
    ].join("\n");

    setGeneratedText(summary);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
      });
    });
  };

  const handleCopy = () => {
    if (!generatedText) return;
    textareaRef.current?.select();
    const done = () => setStatus("Copied — paste it into WhatsApp or email to send.");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(generatedText).then(done, () => {
        document.execCommand("copy");
        done();
      });
    } else {
      document.execCommand("copy");
      done();
    }
  };

  return (
    <main id="top" className="subpage">
      {/* ============ ENQUIRE (light) ============ */}
      <section
        className="band band-light enquire"
        id="enquire"
        data-theme="light"
        data-chapter-name="enquire"
      >
        <div className="band-head">
          <p className="caption reveal">06 — Enquire</p>
          <h2 className="display display-dark scrub reveal">
            Start
            <br />
            the trail
          </h2>
          <p className="mono-small reveal">
            Fill this in and we will reply with next steps and a first estimate conversation. No
            spam, no obligation.
          </p>
        </div>

        <form className="enquiry-form" id="enquiryForm" onSubmit={handleSubmit} noValidate>
          <label>
            Your name *
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              placeholder="Full name"
              value={formState.name}
              onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
            />
          </label>
          <label>
            Phone / WhatsApp *
            <input
              type="tel"
              name="contact"
              autoComplete="tel"
              required
              placeholder="+91 …"
              value={formState.contact}
              onChange={(e) => setFormState((prev) => ({ ...prev, contact: e.target.value }))}
            />
          </label>
          <label>
            Event type
            <select
              name="eventType"
              id="eventType"
              value={formState.eventType}
              onChange={(e) => setFormState((prev) => ({ ...prev, eventType: e.target.value }))}
            >
              {EVENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
          <label>
            Event date
            <input
              type="date"
              name="date"
              value={formState.date}
              onChange={(e) => setFormState((prev) => ({ ...prev, date: e.target.value }))}
            />
          </label>
          <label>
            City / venue
            <input
              type="text"
              name="city"
              placeholder="City, or venue if booked"
              value={formState.city}
              onChange={(e) => setFormState((prev) => ({ ...prev, city: e.target.value }))}
            />
          </label>
          <label>
            Expected guests
            <input
              type="number"
              name="guests"
              min={1}
              placeholder="e.g. 200"
              value={formState.guests}
              onChange={(e) => setFormState((prev) => ({ ...prev, guests: e.target.value }))}
            />
          </label>
          <label className="form-wide">
            Budget range
            <select
              name="budget"
              value={formState.budget}
              onChange={(e) => setFormState((prev) => ({ ...prev, budget: e.target.value }))}
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
          <label className="form-wide">
            Tell us about the day
            <textarea
              name="notes"
              rows={4}
              placeholder="Theme, must-haves, anything you are worried about…"
              value={formState.notes}
              onChange={(e) => setFormState((prev) => ({ ...prev, notes: e.target.value }))}
            />
          </label>
          <div className="form-actions form-wide">
            <button type="submit" className="btn btn-solid magnetic">
              Prepare my enquiry →
            </button>
            <p className="caption" id="formStatus" role="status">
              {status}
            </p>
          </div>
          <div
            ref={resultRef}
            className="form-result form-wide"
            id="formResult"
            hidden={generatedText === null}
          >
            <p className="caption">Your enquiry, ready to send</p>
            <textarea
              ref={textareaRef}
              id="enquiryText"
              rows={9}
              readOnly
              value={generatedText ?? ""}
            />
            <div className="form-actions">
              <button type="button" className="btn btn-solid" id="copyEnquiry" onClick={handleCopy}>
                Copy enquiry
              </button>
              <p className="caption">
                Add your business WhatsApp number in the code
                <br />
                to turn this into a one-tap WhatsApp send.
              </p>
            </div>
          </div>
        </form>
      </section>

      <Footer onNavigate={navigate} />
    </main>
  );
}
