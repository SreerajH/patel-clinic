"use client";

import { useEffect, useState } from "react";
import { clinic, waDefault } from "@/lib/clinic";

const links = [
  { href: "#care", label: "Care" },
  { href: "#monitoring", label: "Monitoring" },
  { href: "#doctor", label: "Doctor" },
  { href: "#visit", label: "Visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-sand/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(20,86,79,0.10)]"
          : "bg-transparent"
      }`}
    >
      <div
        className={`wrap flex items-center justify-between transition-all duration-300 ${
          scrolled ? "py-3" : "py-4 sm:py-5"
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-[1.3rem] font-semibold tracking-tight text-teal"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-md bg-teal text-white text-sm font-bold shadow-soft"
          >
            P
          </span>
          <span>
            Patel <span className="text-vital-d">Clinic</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.92rem] font-medium text-graphite/75 transition-colors hover:text-teal"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={waDefault}
          target="_blank"
          rel="noopener noreferrer"
          className="group btn-ember !px-5 !py-2.5 text-[0.88rem]"
          aria-label="Book online to skip the wait"
          title="Book online — skip the queue"
        >
          Book online
        </a>
      </div>
    </header>
  );
}
