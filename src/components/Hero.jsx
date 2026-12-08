import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  FaInstagram,
  FaXTwitter,
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa6";
import "./Hero.css";

const EMAIL = "rayanofficial123@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/___rayankhan___/";

const socialPlatforms = [
  { name: "Instagram", detail: "@___rayankhan___", icon: <FaInstagram />, className: "instagram", url: INSTAGRAM_URL },
  { name: "X / Twitter", detail: "Follow on X", icon: <FaXTwitter />, className: "twitter", url: "https://x.com/pathaansrk2" },
  { name: "GitHub", detail: "My projects", icon: <FaGithub />, className: "github", url: "https://github.com/Rkhan890" },
  { name: "LinkedIn", detail: "Professional profile", icon: <FaLinkedinIn />, className: "linkedin", url: "https://www.linkedin.com/in/contactrayankhan" },
  { name: "WhatsApp", detail: "Let's connect", icon: <FaWhatsapp />, className: "whatsapp", url: "https://wa.me/917007429083" },
  { name: "Email", detail: EMAIL, icon: <FaEnvelope />, className: "email", url: `mailto:${EMAIL}` },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Hero() {
  return (
    <main className="hero" id="home">
      <div className="hero-container">

        <motion.section className="hero-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}>

          <div className="hero-portrait">
            <img
              src="/images/rayan-hero.webp"
              alt="Rayan Khan"
              className="hero-image"
              fetchPriority="high"
            />
            <div className="hero-image-overlay" />

            <div className="hero-topbar">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hero-profile-link">
                <span className="hero-profile-avatar">RK</span>
                <span>@___rayankhan___</span>
              </a>

              <a href={`mailto:${EMAIL}`} className="hero-work-button">
                <Mail />
                <span>Work with me</span>
              </a>
            </div>
          </div>

          <motion.div className="hero-content"
            variants={stagger}
            initial="hidden"
            animate="visible">

            <motion.div className="hero-eyebrow" variants={reveal}>
              REEL CREATOR • DIGITAL CREATOR
            </motion.div>

            <motion.h1 variants={reveal}>
              RAYAN <span>KHAN</span>
            </motion.h1>

            <motion.div className="hero-title-line" variants={reveal} />

            <motion.p className="hero-description" variants={reveal}>
              Creating content, capturing stories and building
              digital experiences.
            </motion.p>

            <motion.div className="hero-stats" variants={reveal}>
              <div className="hero-stat">
                <strong>CREATOR</strong>
                <span>Digital Content</span>
              </div>
              <div className="hero-stat">
                <strong>CREATIVE</strong>
                <span>Visual Stories</span>
              </div>
              <div className="hero-stat">
                <strong>DEVELOPER</strong>
                <span>Web Projects</span>
              </div>
            </motion.div>

            <motion.div className="hero-featured-grid" variants={reveal}>
              {socialPlatforms.slice(0, 3).map((platform) => (
                <a key={platform.name} href={platform.url}
                  target="_blank" rel="noopener noreferrer"
                  className={`hero-featured-card ${platform.className}`}>
                  <span className="featured-icon">{platform.icon}</span>
                  <span className="featured-info">
                    <strong>{platform.name}</strong>
                    <small>{platform.detail}</small>
                  </span>
                  <ArrowUpRight className="featured-arrow" />
                </a>
              ))}
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section className="hero-about"
          initial="hidden" whileInView="visible"
          variants={reveal} viewport={{ once: true }}>
          <div className="section-heading">
            <span>ABOUT</span>
            <span className="section-heading-line" />
          </div>

          <h2>
            Digital Creator <span>&</span> Building
            <strong> My Own Digital Identity.</strong>
          </h2>

          <p>
            I'm Rayan Khan — a reel creator and web developer
            passionate about creativity, storytelling and technology.
          </p>
        </motion.section>

        <motion.section className="hero-social-section"
          id="platforms"
          initial="hidden" whileInView="visible"
          variants={stagger} viewport={{ once: true, amount: 0.1 }}>

          <div className="social-section-title">
            <h2>Find me on</h2>
            <span>My social platforms</span>
          </div>

          <div className="social-avatar-row">
            {socialPlatforms.map((platform) => (
              <a key={platform.name} href={platform.url}
                target={platform.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={platform.name}
                className={`social-avatar ${platform.className}`}>
                {platform.icon}
              </a>
            ))}
          </div>

          <div className="social-category-heading">
            <span>RAYAN KHAN</span>
            <i />
          </div>

          <div className="hero-social-grid">
            {socialPlatforms.map((platform) => (
              <motion.a key={platform.name}
                href={platform.url}
                target={platform.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={`hero-social-card ${platform.className}`}
                variants={reveal}
                whileTap={{ scale: 0.97 }}>

                <span className="social-icon">{platform.icon}</span>
                <span className="social-info">
                  <strong>{platform.name}</strong>
                  <small>{platform.detail}</small>
                </span>
                <ArrowUpRight className="social-arrow" />
              </motion.a>
            ))}
          </div>
        </motion.section>

        <motion.section className="hero-collaboration" variants={reveal}>
          <div>
            <span className="collaboration-label">
              <span className="availability-dot" />
              OPEN TO COLLABORATIONS
            </span>
            <h2>Let's create something great.</h2>
          </div>

          <a href={`mailto:${EMAIL}`} className="collaboration-button">
            Get in touch <ArrowUpRight />
          </a>
        </motion.section>

        <footer className="hero-bottom-line">
          <span>BASED IN LUCKNOW, INDIA</span>
          <span>RAYAN KHAN © 2026</span>
        </footer>

      </div>
    </main>
  );
}