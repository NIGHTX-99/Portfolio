"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  // ryoku.dev behaviour: solid 96% background + hairline border after 40px of scroll
  useEffect(() => {
    const apply = () => setSolid(window.scrollY > 40);
    apply();
    window.addEventListener("scroll", apply, { passive: true });
    return () => window.removeEventListener("scroll", apply);
  }, []);

  // Close the mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the mobile menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`hdr${solid ? " solid" : ""}`}>
      <div className="hdr-in">
        <Link href="/" className="logo" aria-label="Aashutosh Chaudhary — home">
          <span className="logo-mark">AC</span>
          <span className="logo-word">Aashutosh</span>
        </Link>

        <nav className="hdr-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hdr-link${pathname === item.href ? " active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hdr-right">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="ver"
            aria-label="GitHub"
          >
            <span className="ver-dot" aria-hidden="true" />
            <span className="mono">v1.0.0</span>
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="stars"
            aria-label="GitHub stars"
          >
            <span aria-hidden="true">★</span>
            <span className="tnum">0</span>
          </a>
          <Link href="/contact" className="btn v-outline s-md hdr-docs">
            <span className="btn-in">Contact</span>
          </Link>
          <button
            type="button"
            className={`burger${open ? " open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="site-menu" className={`menu${open ? " is-open" : ""}`}>
        <div className="menu-group">
          <span className="label">Pages</span>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`menu-link${pathname === item.href ? " active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
