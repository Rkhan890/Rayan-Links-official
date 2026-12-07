import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

import {
  FaInstagram,
  FaXTwitter,
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa6";

import "./Hero.css";

/* Ek jagah change karo, dono jagah update ho jayega */
const EMAIL = "rayanofficial123@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/___rayankhan___/";

const socialPlatforms = [
  {
    name: "Instagram",
    icon: <FaInstagram />,
    className: "instagram",
    url: INSTAGRAM_URL,
  },
  {
    name: "X / Twitter",
    icon: <FaXTwitter />,
    className: "twitter",
    url: "https://x.com/pathaansrk2",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    className: "github",
    url: "https://github.com/Rkhan890",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    className: "linkedin",
    url: "https://www.linkedin.com/in/contactrayankhan",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    className: "whatsapp",
    url: "https://wa.me/917007429083",
  },
  {
    name: "Email",
    icon: <FaEnvelope />,
    className: "email",
    url: `mailto:${EMAIL}`,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Hero() {
  return (
    <main className="hero" id="home">
      <div className="hero-container">
        {/* MAIN PROFILE CARD */}
        <motion.section
          className="hero-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* TOP BAR */}
          <div className="hero-topbar">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-profile-link"
            >
              <span className="hero-profile-dot" aria-hidden="true" />
              {/* span zaroori hai: chhoti screen par text ... se cut hoga, overflow nahi karega */}
              <span className="hero-profile-text">@___RAYANKHAN___</span>
              <ArrowUpRight />
            </a>

            <a href={`mailto:${EMAIL}`} className="hero-work-button">
              WORK WITH ME
              <ArrowUpRight />
            </a>
          </div>

          {/* PROFILE IMAGE */}
          <div className="hero-portrait">
            <img
              src="/images/rayan-hero.webp"
              alt="Rayan Khan"
              className="hero-image"
              decoding="async"
            />

            <div className="hero-image-overlay" />

            <div className="hero-photo-label">
              <span className="hero-photo-dot" aria-hidden="true" />
              CREATIVE MIND. REAL STORIES.
            </div>
          </div>

          {/* PROFILE INTRODUCTION */}
          <motion.div
            className="hero-content"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-eyebrow" variants={reveal}>
              <Sparkles />
              <span>DIGITAL CREATOR / DEVELOPER</span>
            </motion.div>

            <motion.h1 variants={reveal}>
              RAYAN <span>KHAN.</span>
            </motion.h1>

            <motion.p className="hero-description" variants={reveal}>
              Creating content, capturing stories and building digital
              experiences that inspire people.
            </motion.p>

            {/* ABOUT */}
            <motion.div className="hero-about" variants={reveal}>
              <div className="section-heading">
                <span>ABOUT</span>
                <span className="section-heading-line" />
              </div>

              <p>
                I'm Rayan Khan — a digital creator, web developer and
                videographer passionate about creativity, storytelling and
                technology.
              </p>
            </motion.div>

            {/* SOCIAL PLATFORMS */}
            <motion.section
              className="hero-social-section"
              variants={reveal}
              id="platforms"
            >
              <div className="section-heading">
                <span>FIND ME ONLINE</span>
                <span className="section-heading-line" />
              </div>

              <div className="hero-social-grid">
                {socialPlatforms.map((platform, index) => {
                  const isExternal = !platform.url.startsWith("mailto:");

                  return (
                    <motion.a
                      key={platform.name}
                      href={platform.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={`hero-social-card ${platform.className}`}
                      aria-label={
                        isExternal
                          ? `Visit ${platform.name}`
                          : `Send an ${platform.name.toLowerCase()}`
                      }
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.06,
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="social-icon" aria-hidden="true">
                        {platform.icon}
                      </span>

                      <span className="social-info">
                        <strong>{platform.name}</strong>
                      </span>

                      <ArrowUpRight className="social-arrow" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.section>

            {/* COLLABORATION STATUS */}
            <motion.section className="hero-collaboration" variants={reveal}>
              <span className="collaboration-label">
                <span className="availability-dot" aria-hidden="true" />
                OPEN TO COLLABORATIONS
              </span>
            </motion.section>
          </motion.div>

          {/* FOOTER */}
          <footer className="hero-bottom-line">
            <span>BASED IN LUCKNOW, INDIA</span>
            <span>RAYAN KHAN © 2026</span>
          </footer>
        </motion.section>
      </div>
    </main>
  );
}