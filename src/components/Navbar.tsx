"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { personalInfo } from "@/lib/data";

const navLinks = [
  { label: "About", href: "#about", number: "01" },
  { label: "Experience", href: "#experience", number: "02" },
  { label: "Projects", href: "#projects", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35] },
    );

    ["home", ...navLinks.map((link) => link.href.slice(1))].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const drawer = drawerRef.current;
    const trigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    const focusable = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    document.body.style.overflow = "hidden";
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key !== "Tab" || !focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`sketch-navbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="sketch-container sketch-navbar__inner">
          <a
            href="#home"
            className="sketch-logo"
            aria-label={`${personalInfo.name}, kembali ke beranda`}
          >
            AS<span>.</span>
          </a>

          <nav className="sketch-tabs" aria-label="Navigasi utama">
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={active ? "is-active" : ""}
                  aria-current={active ? "page" : undefined}
                >
                  <small>{link.number}</small>
                  {link.label}
                  <span className="sketch-tabs__line" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="sketch-navbar__actions">
            <button
              type="button"
              className="icon-button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label={
                resolvedTheme === "dark"
                  ? "Aktifkan tema terang"
                  : "Aktifkan tema gelap"
              }
            >
              {resolvedTheme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              className="icon-button sketch-menu-button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="sketch-mobile-menu"
              aria-label="Buka menu"
            >
              <Menu size={21} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={drawerRef}
        id="sketch-mobile-menu"
        className={`sketch-drawer ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        aria-hidden={!menuOpen}
        data-lenis-prevent
      >
        <div className="sketch-drawer__paper">
          <div className="sketch-drawer__top">
            <span className="sketch-logo">
              AS<span>.</span>
            </span>
            <button
              type="button"
              className="icon-button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Navigasi mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                <small>{link.number}</small>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <p>Automation / Embedded Systems / IoT</p>
        </div>
      </div>
    </>
  );
}
