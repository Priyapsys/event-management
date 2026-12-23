import type { Metadata } from "next";
import { AboutPage } from "../../views/AboutPage";

export const metadata: Metadata = {
  title: "Who we are — Hawkance",
  description:
    "Meet Hawkance: a new event-management team and its CEOs. We plan the day, you live it.",
};

export default function Page() {
  return <AboutPage />;
}
