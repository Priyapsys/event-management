import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "../components/SiteShell";
import "../styles.css";

export const metadata: Metadata = {
  title: "Hawkance — Event Management, Mapped Like a Trail",
  description:
    "Hawkance plans weddings, birthdays, corporate events and festivals. We plan the day, you live it.",
  icons: {
    icon: "/assets/hawkance-logo.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=melodrama@500,600,700&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
