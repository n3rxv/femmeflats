"use client";
import { useState } from "react";
import Link from "next/link";

/* The site's one navbar. It was written inline on the landing page and nowhere
   else, so every other route either had its own cut-down header or none at all.
   Fixed, so it holds across the landing page's scroll-snap sections; every page
   clears it with padding-top: var(--nav-h). */

const LINKS = ["Discover", "How it works", "Flats", "About us"];

export default function Nav() {
  const [active, setActive] = useState("Discover");

  return (
    <nav className="site-nav">
      <Link href="/" className="site-nav-mark font-display">FemmeFlats</Link>

      <div className="site-nav-links">
        {LINKS.map((link) => (
          <span
            key={link}
            className="nav-link"
            style={{ position: "relative" }}
            onClick={() => setActive(link)}
          >
            {link}
            {active === link && <span className="nav-pill" />}
          </span>
        ))}
      </div>

      <div className="site-nav-cta">
        <Link href="/login" className="btn-ghost">Log in</Link>
        <Link href="/signup" className="btn-primary">Join free</Link>
      </div>
    </nav>
  );
}
