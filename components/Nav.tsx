"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const quoteButton =
  "rounded-full bg-[#F5B93F] px-6 py-2.5 font-semibold text-[#071A2F] transition hover:bg-[#FFD070]";

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // handles a page that loads already scrolled
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition duration-300 ${
        scrolled || open
          ? "bg-[#071A2F]/90 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl lg:px-8">
        <Link
          href="/"
          onClick={close}
          className="text-xl font-bold tracking-tight"
        >
          Stone<span className="text-[#F5B93F]">Gold</span>
        </Link>

        {/* Desktop */}
        <div className="items-center hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium transition text-white/80 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className={quoteButton}>
            Request a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="flex flex-col gap-1 px-6 pt-3 pb-6 border-t border-white/10 md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="py-3 font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={close}
            className={`${quoteButton} mt-3 text-center`}
          >
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
}

export default Nav;
