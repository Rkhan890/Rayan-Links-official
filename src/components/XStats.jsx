import xProfileImage from "../assets/x-profile.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import "./XStats.css";

const stats = [
  { value: "1K+", label: "FOLLOWERS" },
  { value: "273K", label: "IMPRESSIONS · 7 DAYS" },
  { value: "3", label: "POSTS DAILY" },
];

export default function XStats() {
  return (
    <section className="x-section" id="x-stats">
      <div className="x-container">

        <motion.div
          className="x-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="x-card-glow" />

          {/* PROFILE HEADER */}

          <div className="x-card-top">
            <div className="x-profile">

              <div className="x-avatar">
                 <img
    src={xProfileImage}
    alt="Rayan Khan X Profile"
  />
              </div>

              <div className="x-identity">
                <span className="x-name">RAYAN KHAN</span>
                <span className="x-handle">@pathaansrk2</span>
                <span className="x-role">CREATOR ON X</span>
              </div>

            </div>

            <a
              href="https://x.com/pathaansrk2"
              target="_blank"
              rel="noopener noreferrer"
              className="x-profile-link"
              aria-label="Visit X profile"
            >
              <FaXTwitter />
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="x-divider" />

          {/* STATISTICS */}

          <div className="x-stats">
            {stats.map((stat, index) => (
              <motion.div
                className="x-stat"
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.5,
                }}
              >
                <span className="x-stat-value">
                  {stat.value}
                </span>

                <span className="x-stat-label">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="x-card-bottom">
            <span>YOUR VOICE. YOUR IMPACT.</span>

            <span className="x-period">
              LAST 7 DAYS
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
