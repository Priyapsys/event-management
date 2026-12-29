"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Footer } from "../components/Footer";
import { useSite } from "../components/SiteShell";
import { BUDGET_OPTIONS, EVENT_TYPE_OPTIONS } from "../data/siteData";
import type { EnquiryFormState } from "../types";

const GOOGLE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzgNCtVxhyWVZzaIUpSUQK9RHor4rRW3cD4WO87_twxwMvSiiwK0W-_McYZFZnxsOq6/exec";

const INITIAL_FORM_STATE: EnquiryFormState = {
  name: "",
  contact: "",
  eventType: EVENT_TYPE_OPTIONS[0],
  date: "",
  city: "",
  guests: "",
  budget: BUDGET_OPTIONS[0],
  notes: "",
};

export function EnquirePage() {
  const { navigate } = useSite();
  const [formState, setFormState] = useState<EnquiryFormState>(INITIAL_FORM_STATE);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.contact.trim()) {
      setStatus("Please add your name and phone number so we can reply.");
      return;
    }

    setSubmitting(true);
    setStatus("");

    const record = {
      submittedAt: new Date().toLocaleString("en-IN"),
      name: formState.name.trim(),
      contact: formState.contact.trim(),
      eventType: formState.eventType,
      date: formState.date || "Not fixed yet",
      city: formState.city.trim() || "—",
      guests: formState.guests.trim() || "—",
      budget: formState.budget,
      notes: formState.notes.trim() || "—",
    };

    try {
      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record),
      });
      setFormState(INITIAL_FORM_STATE);
      setSubmitted(true);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
      });
    } catch {
      setStatus("Something went wrong sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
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

        {submitted ? (
          <div ref={resultRef} className="form-result" id="formResult" role="status">
            <p className="caption">Response recorded</p>
            <h3 className="display display-dark" style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>
              Thank you!
            </h3>
            <p className="mono-small">
              Your enquiry has been submitted. Our team will reach out to you shortly.
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-solid magnetic"
                onClick={() => {
                  setSubmitted(false);
                  setStatus("");
                }}
              >
                Submit another response
              </button>
            </div>
          </div>
        ) : (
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
              <button type="submit" className="btn btn-solid magnetic" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit →"}
              </button>
              <p className="caption" id="formStatus" role="status">
                {status}
              </p>
            </div>
          </form>
        )}
      </section>

      <Footer onNavigate={navigate} />
    </main>
  );
}
