import Link from "next/link";
import site from "@/data/site.json";

export function Footer() {
  const { social, contact } = site;

  const socials = [
    { label: "GitHub", href: social.github, email: false },
    { label: "Instagram", href: social.instagram, email: false },
    { label: "LinkedIn", href: social.linkedin, email: false },
    { label: "Email", href: `mailto:${contact.email}`, email: true },
  ];

  return (
    <footer className="border-t border-zinc-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:px-10 md:flex-row lg:px-16">
        {/* Left: copyright */}
        <p className="text-xs text-zinc-400">
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-zinc-600">Aashutosh Chaudhary</span>
          {" · "}
          Built with Next.js
        </p>

        {/* Right: quick links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link href="/about" className="text-xs text-zinc-500 transition-colors hover:text-zinc-900">
            About
          </Link>
          <Link href="/projects" className="text-xs text-zinc-500 transition-colors hover:text-zinc-900">
            Projects
          </Link>
          <Link href="/contact" className="text-xs text-zinc-500 transition-colors hover:text-zinc-900">
            Contact
          </Link>
          {socials.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.email ? undefined : "_blank"}
              rel={l.email ? undefined : "noopener noreferrer"}
              className="text-xs text-zinc-500 transition-colors hover:text-zinc-900"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
