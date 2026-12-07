import instagramImage from "../assets/instagram.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import "./CreatorStats.css";

const stats = [
  { value: "3,000+", label: "FOLLOWERS" },
  { value: "2", label: "REELS EVERY DAY" },
  { value: "10M+", label: "VIEWS ACHIEVED" },
];

export default function CreatorStats() {
  return (
    <section className="creator-section" id="creator-stats">
      <div className="creator-container">
        <motion.div
          className="creator-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="creator-card-glow" />

          <div className="creator-top">
            <div className="creator-profile">
              <div className="creator-avatar">
                <div className="creator-avatar-inner">
                   <img
    src={instagramImage}
    alt="Rayan Khan Instagram Profile"
  />
                </div>
              </div>

              <div className="creator-identity">
                <span className="creator-name">RAYAN KHAN</span>
                <span className="creator-handle">@___rayankhan___</span>
                <span className="creator-role">
                  DIGITAL CONTENT CREATOR
                </span>
              </div>
            </div>

            <a
              href="https://www.instagram.com/___rayankhan___/"
              target="_blank"
              rel="noopener noreferrer"
              className="creator-instagram-link"
              aria-label="Visit Instagram profile"
            >
              <FaInstagram />
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="creator-divider" />

          <div className="creator-stats">
            {stats.map((stat, index) => (
              <motion.div
                className="creator-stat"
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.5,
                }}
              >
                <span className="creator-stat-value">
                  {stat.value}
                </span>
                <span className="creator-stat-label">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="creator-card-bottom">
            <span>CREATING EVERY DAY</span>

            <span className="creator-status">
              <span />
              CONSISTENTLY ACTIVE
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
