"use client";

import { useState } from "react";

import type { SiteSettings } from "@/sanity/lib/types";
import { brandLabel } from "./brand";
import { cleanAttr } from "./clean";
import { useDemoModal } from "./demo-modal";
import { Mark } from "./mark";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const openDemo = useDemoModal();

  return (
    <header className="nav-wrap">
      <a className="logo" href="#top" aria-label={`${brandLabel(settings.brandName)} home`}>
        <Mark />
        {settings.brandName}
      </a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {settings.navLinks?.map((link) => (
          <a key={link.href + link.label} href={cleanAttr(link.href)} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <button
          className="nav-demo mobile-only"
          onClick={() => {
            openDemo();
            setMenuOpen(false);
          }}
        >
          {settings.demoButtonLabel} <span>↗</span>
        </button>
      </nav>
      <button className="nav-demo desktop-only" onClick={openDemo}>
        {settings.demoButtonLabel} <span>↗</span>
      </button>
      <button
        className="menu-button"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
