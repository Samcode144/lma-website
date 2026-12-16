"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "@/app/components/Logo";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
    >
      <path
        d="M3 12h18M3 6h18M3 18h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
    >
      <path
        d="M18 6 6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const navigation = [
  { label: "About LMA", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Departments", href: "/departments" },
  { label: "Projects", href: "/projects" },
  { label: "Programs", href: "/programs" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "News", href: "/news" },
];

export default function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Development notice */}
      <div className="bg-[#064515] px-4 py-2.5 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#F5C328]" />
        LMA-PMU DIGITAL PLATFORM
        <span className="mx-2 text-[#F5C328]">|</span>
        OFFICIAL WEBSITE
      </div>

      {/* Header and navigation */}
      <header className="relative z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            href="/"
            aria-label="LMA-PMU homepage"
            className="flex items-center transition hover:opacity-80"
          >
            <Logo size="md" />
          </Link>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-lg bg-[#064515] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#064515]/90 lg:inline-flex"
          >
            Contact LMA-PMU
            <ArrowIcon />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2.5 text-[#064515] transition hover:bg-slate-100 lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-x-6 text-sm font-medium text-[#064515] lg:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-[#F5C328]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/verification"
              className="font-semibold text-[#F5C328] transition hover:text-[#064515]"
            >
              Staff Verification
            </Link>
          </nav>
        </div>

        {/* Mobile navigation menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="fixed inset-0 top-[6rem] z-40 bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex h-full flex-col overflow-y-auto px-5 py-6"
            >
              <div className="flex flex-col space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="rounded-lg px-4 py-3 text-base font-medium text-[#064515] transition hover:bg-slate-50 hover:text-[#F5C328]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/verification"
                  onClick={closeMobileMenu}
                  className="rounded-lg px-4 py-3 text-base font-semibold text-[#F5C328] transition hover:bg-[#F5C328]/10 hover:text-[#064515]"
                >
                  Staff Verification
                </Link>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-6">
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#064515] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#064515]/90"
                >
                  Contact LMA-PMU
                  <ArrowIcon />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
