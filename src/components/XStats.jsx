import xProfileImage from "../assets/x-profile.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import "./XStats.css";

const stats = [
  { value: "273K", label: "impressions · 7 days" },
  { value: "3", label: "posts daily" },
  { value: "1K+", label: "followers" },
];

export default function XStats() {
  return (
    <section className="x-section" id="x-stats">
      <div className="x-container">

        <div className="x-section-heading">
          <h2>X / Twitter</h2>
          <span>Daily thoughts & updates</span>
        </div>

        <motion.div
          className="x-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="x-cover">
            <img src={xProfileImage} alt="" />
            <div className="x-cover-overlay" />

            <div className="x-platform">
              <FaXTwitter />
              <span>Follow me on X</span>
            </div>
          </div>

          <div className="x-content">

            <div className="x-profile">
              <div className="x-avatar">
                <img src={xProfileImage} alt="Rayan Khan X profile" />
              </div>

              <div className="x-identity">
                <h3>RAYAN KHAN</h3>
                <span>@pathaansrk2</span>
                <small>CREATOR ON X</small>
              </div>
            </div>

            <div className="x-main-number">
              <strong>273K</strong>
              <span>impressions in the last 7 days</span>
            </div>

            <div className="x-stats">
              {stats.map((stat, index) => (
                <motion.div
                  className="x-stat"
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

            <div className="x-gallery-heading">
              <span>MY VOICE ON X</span>
              <span>01 — 03</span>
            </div>

            <div className="x-gallery">
              <div className="x-gallery-card x-gallery-one">
                <FaXTwitter />
                <span>THOUGHTS</span>
              </div>

              <div className="x-gallery-card x-gallery-two">
                <FaXTwitter />
                <span>UPDATES</span>
              </div>

              <div className="x-gallery-card x-gallery-three">
                <FaXTwitter />
                <span>COMMUNITY</span>
              </div>
            </div>

            <div className="x-actions">
              <a
                href="https://x.com/pathaansrk2"
                target="_blank"
                rel="noopener noreferrer"
                className="x-follow"
              >
                Follow <ArrowUpRight size={19} />
              </a>

              <a
                href="https://x.com/pathaansrk2"
                target="_blank"
                rel="noopener noreferrer"
                className="x-watch"
              >
                <FaXTwitter /> View profile
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}