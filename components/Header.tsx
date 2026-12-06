"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="hdr">
      <div className="hdr-in">
        <Link
          href="/"
          className="logo"
          aria-label="Aashutosh Chaudhary — home"
        >
          <span className="logo-mark">AC</span>
          <span className="logo-word">Aashutosh</span>
        </Link>

        <nav className="hdr-nav" aria-label="Primary">
          {navItems.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`hdr-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}

          <button
            type="button"
            className={`burger ${isMenuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-controls="site-menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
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
            <span className="star" aria-hidden="true">★</span>
            <span className="tnum">0</span>
          </a>
          <Link
            href="/contact"
            className="btn v-outline s-md hdr-docs"
          >
            <span className="btn-in">Contact</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
