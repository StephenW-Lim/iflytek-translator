"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#business", label: "Business" },
  { href: "#travel", label: "Travel" },
  { href: "#study", label: "Study" },
  { href: "#demo", label: "Live demo" },
  { href: "#specs", label: "Compare" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="#top" aria-label="iFLYTEK home">
          <span className="brand-dot" aria-hidden="true" />
          iFLYTEK
        </a>
        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-sage" href="#closing">
          Get yours
        </a>
      </div>
    </header>
  );
}
