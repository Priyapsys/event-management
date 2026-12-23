import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquirePage } from "../../views/EnquirePage";

export const metadata: Metadata = {
  title: "Enquire — Hawkance",
  description:
    "Start your Hawkance enquiry: tell us the event, date and city, and we reply with next steps.",
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <EnquirePage />
    </Suspense>
  );
}
