
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import {
  FaInstagram,
  FaXTwitter,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";

import "./Navbar.css";

/* =========================================
   RAYAN KHAN — SOCIAL PROFILES
========================================= */

const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/___rayankhan___/",
  },
  {
    name: "X",
    icon: FaXTwitter,
    url: "https://x.com/pathaansrk2",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/Rkhan890",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/contactrayankhan",
  },
];

/* =========================================
   NAVIGATION
========================================= */

const navigation = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PLATFORMS", href: "#platforms" },
  { label: "CONTENT", href: "#content" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* SCROLL DETECTION */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* BODY SCROLL LOCK + ESCAPE */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  /* CLOSE MENU */

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* =====================================
          MAIN NAVBAR
      ===================================== */}

      <motion.header
        className={`navbar ${
          scrolled ? "navbar-scrolled" : ""
        } ${menuOpen ? "navbar-menu-open" : ""}`}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="navbar-container">

          {/* LOGO */}

          <a
            href="#home"
            className="navbar-logo"
            onClick={closeMenu}
            aria-label="Rayan Khan home"
          >
            <span className="logo-name">RAYAN</span>
            <span className="logo-accent">KHAN</span>
            <span className="logo-dot">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}

          <nav
            className="navbar-links"
            aria-label="Main navigation"
          >
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-link"
              >
                <span className="nav-number">
                  0{index + 1}
                </span>

                <span>{item.label}</span>

                <span className="nav-underline" />
              </a>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}

          <div className="navbar-actions">

            <div className="navbar-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-social-icon"
                    aria-label={`Visit ${social.name}`}
                    title={social.name}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <a href="#contact" className="navbar-cta">
              <span>LET'S TALK</span>
              <ArrowUpRight />
            </a>

          </div>

          {/* MOBILE MENU TOGGLE */}

          <button
            type="button"
            className="navbar-menu-button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ rotate: -80, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 80, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? <X /> : <Menu />}
              </motion.span>
            </AnimatePresence>
          </button>

        </div>
      </motion.header>

      {/* =====================================
          MOBILE NAVIGATION
      ===================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="mobile-menu-content">

              <div className="mobile-menu-heading">
                <span className="mobile-menu-label">
                  NAVIGATION
                </span>

                <span className="mobile-menu-index">
                  01 — 05
                </span>
              </div>

              {/* NAV LINKS */}

              <nav className="mobile-nav-links">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="mobile-nav-link"
                    initial={{ opacity: 0, x: -22 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.055,
                      duration: 0.35,
                    }}
                  >
                    <span className="mobile-nav-number">
                      0{index + 1}
                    </span>

                    <span className="mobile-nav-text">
                      {item.label}
                    </span>

                    <ArrowUpRight className="mobile-nav-arrow" />
                  </motion.a>
                ))}
              </nav>

              {/* SOCIAL PROFILES */}

              <div className="mobile-social-section">

                <span className="mobile-social-heading">
                  CONNECT WITH ME
                </span>

                <div className="mobile-socials">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${social.name}`}
                        className="mobile-social-icon"
                      >
                        <Icon />
                      </a>
                    );
                  })}
                </div>

              </div>

              {/* FOOTER */}

              <div className="mobile-menu-footer">

                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="mobile-contact-button"
                >
                  <span>WORK WITH ME</span>
                  <ArrowUpRight />
                </a>

                <p className="mobile-copyright">
                  © 2026 RAYAN KHAN. ALL RIGHTS RESERVED.
                </p>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
