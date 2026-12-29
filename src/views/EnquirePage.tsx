"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Footer } from "../components/Footer";
import { useSite } from "../components/SiteShell";
import { BUDGET_OPTIONS, EVENT_TYPE_OPTIONS } from "../data/siteData";
import type { EnquiryFormState } from "../types";

// Paste your Google Apps Script Web App URL here to send every submission
// straight into a live Google Sheet on your side.
const GOOGLE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzgNCtVxhyWVZzaIUpSUQK9RHor4rRW3cD4WO87_twxwMvSiiwK0W-_McYZFZnxsOq6/exec";

const STORAGE_KEY = "hawkance_enquiries";

interface EnquiryRecord extends EnquiryFormState {
  submittedAt: string;
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

function loadSavedEnquiries(): EnquiryRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EnquiryRecord[]) : [];
  } catch {
    return [];
  }
}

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
  const [submitting, setSubmitting] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [savedCount, setSavedCount] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSavedCount(loadSavedEnquiries().length);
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

    const record: EnquiryRecord = {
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

    const existing = loadSavedEnquiries();
    const updated = [...existing, record];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setSavedCount(updated.length);

    let sentToSheet = false;
    if (GOOGLE_SHEET_WEBHOOK_URL) {
      try {
        await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(record),
        });
        sentToSheet = true;
      } catch {
        sentToSheet = false;
      }
    }

    const summary = [
      "Hello Hawkance, I would like to plan an event.",
      `Name: ${record.name}`,
      `Phone: ${record.contact}`,
      `Event type: ${record.eventType}`,
      `Date: ${record.date}`,
      `City / venue: ${record.city}`,
      `Guests: ${record.guests}`,
      `Budget: ${record.budget}`,
      `Notes: ${record.notes}`,
    ].join("\n");

    setGeneratedText(summary);
    setStatus(
      sentToSheet
        ? "Submitted — saved to your sheet and ready to export as Excel."
        : "Submitted — your enquiry has been saved."
    );
    setSubmitting(false);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
      });
    });
  };

  const handleDownloadExcel = () => {
    const records = loadSavedEnquiries();
    if (records.length === 0) {
      setStatus("No enquiries saved yet.");
      return;
    }

    const headers = [
      "Submitted At",
      "Name",
      "Phone / WhatsApp",
      "Event Type",
      "Event Date",
      "City / Venue",
      "Guests",
      "Budget",
      "Notes",
    ];
    const rows = records.map((r) =>
      [
        r.submittedAt,
        r.name,
        r.contact,
        r.eventType,
        r.date,
        r.city,
        r.guests,
        r.budget,
        r.notes,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hawkance-enquiries.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatus(`Downloaded Excel sheet (${records.length} row${records.length === 1 ? "" : "s"}).`);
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
            <button type="submit" className="btn btn-solid magnetic" disabled={submitting}>
              {submitting ? "Submitting…" : "Submit →"}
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
            <p className="caption">Enquiry submitted</p>
            <textarea id="enquiryText" rows={9} readOnly value={generatedText ?? ""} />
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-solid"
                id="downloadExcel"
                onClick={handleDownloadExcel}
              >
                Download Excel (.csv)
              </button>
              <p className="caption">
                {savedCount} enquir{savedCount === 1 ? "y" : "ies"} saved in this browser.
                <br />
                Submissions sync directly to your Google Sheet.
              </p>
            </div>
          </div>
        </form>
      </section>

      <Footer onNavigate={navigate} />
    </main>
  );
}
