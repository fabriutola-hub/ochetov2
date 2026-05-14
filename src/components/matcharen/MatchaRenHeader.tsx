"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Phone, MapPin, Mail } from "lucide-react";
import type { NavLink } from "@/types/matcharen";

const navLinks: NavLink[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "menu", href: "/menu" },
  { label: "location", href: "/location" },
  { label: "contact", href: "/contact" },
];

const menuImages = [
  "/images/home/main-view-image-1.webp",
  "/images/home/main-view-image-3.webp",
  "/images/home/main-view-image-5.webp",
];

export function MatchaRenHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState("/");

  useEffect(() => {
    setActivePath(window.location.pathname);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`ren-header-v3 ${scrolled ? "is-scrolled" : ""}`}>
        {/* Logo */}
        <motion.a
          className="ren-logo-card-v3"
          href="/"
          aria-label="Ocheto home"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <img src="/images/common/ocheto-logo.png" alt="Ocheto" />
        </motion.a>

        {/* Desktop Navigation */}
        <motion.nav
          className="ren-desktop-nav-v3"
          aria-label="Primary navigation"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ul>
            {navLinks.map((link, i) => {
              const isActive = activePath === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={isActive ? "is-active" : ""}
                    data-index={`0${i + 1}`}
                  >
                    <span className="ren-nav-label">{link.label}</span>
                    <span className="ren-nav-underline" />
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.nav>

        {/* Mobile Menu Button */}
        <button
          className={`ren-menu-button-v3 ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "close menu" : "open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="ren-menu-line ren-menu-line-top" />
          <span className="ren-menu-line ren-menu-line-mid" />
          <span className="ren-menu-line ren-menu-line-bot" />
        </button>
      </header>

      {/* Mobile Panel V4 - Elaborate Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="ren-mobile-panel-v4"
            initial={{ clipPath: "circle(0% at calc(100% - 38px) 38px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 38px) 38px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 38px) 38px)" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Decorative images that float */}
            <div className="ren-mobile-panel-images" aria-hidden="true">
              {menuImages.map((src, i) => (
                <motion.img
                  key={src}
                  src={src}
                  alt=""
                  initial={{ opacity: 0, y: 40, rotate: -5 + i * 5 }}
                  animate={{ opacity: 0.15, y: 0, rotate: -5 + i * 5 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
                  style={{ animationDelay: `${i * 2}s` }}
                />
              ))}
            </div>

            <div className="ren-mobile-panel-content">
              {/* Top bar with logo */}
              <motion.div
                className="ren-mobile-panel-top"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <img src="/images/common/ocheto-logo.png" alt="Ocheto" />
                <span className="ren-mobile-panel-tag">Navigation</span>
              </motion.div>

              {/* Main nav links */}
              <nav aria-label="Mobile navigation">
                <ul className="ren-mobile-nav-list">
                  {navLinks.map((link, i) => {
                    const isActive = activePath === link.href;
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.25 + i * 0.08,
                          ease: [0.2, 0.8, 0.2, 1],
                        }}
                      >
                        <a
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={`ren-mobile-nav-link ${isActive ? "is-active" : ""}`}
                        >
                          <span className="ren-mobile-nav-num">0{i + 1}</span>
                          <span className="ren-mobile-nav-text">{link.label}</span>
                          <span className="ren-mobile-nav-arrow">
                            <ArrowUpRight size={28} />
                          </span>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Bottom info section */}
              <motion.div
                className="ren-mobile-panel-bottom"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <div className="ren-mobile-panel-info">
                  <div className="ren-mobile-panel-info-item">
                    <MapPin size={16} />
                    <span>950 E 3rd St, Los Angeles</span>
                  </div>
                  <div className="ren-mobile-panel-info-item">
                    <Phone size={16} />
                    <a href="tel:+12135551234">(213) 555-1234</a>
                  </div>
                  <div className="ren-mobile-panel-info-item">
                    <Mail size={16} />
                    <a href="mailto:hello@ocheto.com">hello@ocheto.com</a>
                  </div>
                </div>

                <div className="ren-mobile-panel-socials">
                  <a href="https://www.instagram.com/matcha.ren/" target="_blank" rel="noreferrer" aria-label="Instagram">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                  <a href="#" aria-label="TikTok">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
