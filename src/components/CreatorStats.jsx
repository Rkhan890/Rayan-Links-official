import instagramImage from "../assets/instagram.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import "./CreatorStats.css";

const stats = [
  { value: "150+", label: "posts" },
  { value: "Daily", label: "new reels" },
  { value: "10M+", label: "total views" },
];

export default function CreatorStats() {
  return (
    <section className="creator-section" id="creator-stats">
      <div className="creator-container">

        <div className="creator-section-heading">
          <h2>Instagram</h2>
          <span>New reels daily</span>
        </div>

        <motion.div
          className="creator-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="creator-cover">
            <img src={instagramImage} alt="" />
            <div className="creator-cover-overlay" />

            <div className="creator-platform">
              <FaInstagram />
              <span>Instagram</span>
            </div>
          </div>

          <div className="creator-content">

            <div className="creator-profile">
              <div className="creator-avatar">
                <img src={instagramImage} alt="Rayan Khan" />
              </div>

              <div className="creator-identity">
                <h3>@___rayankhan___</h3>
                <span>Rayan Khan on Instagram</span>
              </div>
            </div>

            <div className="creator-main-number">
              <strong>3,000+</strong>
              <span>followers and growing every day</span>
            </div>

            <div className="creator-stats">
              {stats.map((stat, index) => (
                <motion.div
                  className="creator-stat"
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.5 }}
                >
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="creator-gallery-heading">
              <span>CONTENT THAT CONNECTS</span>
              <span>01 — 03</span>
            </div>

            <div className="creator-gallery">
              <div className="creator-gallery-card gallery-one">
                <span>REELS</span>
                <small>Creating every day</small>
              </div>

              <div className="creator-gallery-card gallery-two">
                <span>CREATIVITY</span>
                <small>Made to connect</small>
              </div>

              <div className="creator-gallery-card gallery-three">
                <span>PASSION</span>
                <small>Always creating</small>
              </div>
            </div>

            <div className="creator-actions">
              <a
                href="https://www.instagram.com/___rayankhan___/"
                target="_blank"
                rel="noopener noreferrer"
                className="creator-follow"
              >
                Follow <ArrowUpRight size={19} />
              </a>

              <a
                href="https://www.instagram.com/___rayankhan___/"
                target="_blank"
                rel="noopener noreferrer"
                className="creator-watch"
              >
                <FaInstagram /> Watch reels
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}