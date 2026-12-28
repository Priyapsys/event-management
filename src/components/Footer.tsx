"use client";

interface FooterProps {
  onNavigate: (to: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const links = [
    { label: "Services", to: "/#services" },
    { label: "Process", to: "/#process" },
    { label: "Who we are", to: "/about" },
    { label: "Our People", to: "/about#team" },
    { label: "Enquire", to: "/enquire" },
  ];

  return (
    <footer className="band band-dark footer" data-theme="dark" data-chapter-name="enquire">
      <p className="caption reveal">End of trail — for now</p>
      <h2 className="display footer-title scrub reveal">Hawkance</h2>
      <div className="footer-row">
        <nav className="footer-links" aria-label="Footer">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.to}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.to);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="caption footer-caption">
          Hawkance event management
          <br />
          We plan the day — you live it
          <br />
          Photos on this page are temporary placeholders
        </p>
      </div>
    </footer>
  );
}
