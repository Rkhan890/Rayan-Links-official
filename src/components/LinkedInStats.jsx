import linkedinImage from "../assets/linkedin.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import "./LinkedInStats.css";

const stats = [
  { value: "500+", label: "connections" },
  { value: "662", label: "followers" },
  { value: "1", label: "post daily" },
];

export default function LinkedInStats() {
  return (
    <section className="linkedin-section" id="linkedin-stats">
      <div className="linkedin-container">

        <div className="linkedin-section-heading">
          <h2>LinkedIn</h2>
          <span>Building professional connections</span>
        </div>

        <motion.div
          className="linkedin-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="linkedin-cover">
            <img src={linkedinImage} alt="" />
            <div className="linkedin-cover-overlay" />

            <div className="linkedin-platform">
              <FaLinkedinIn />
              <span>LinkedIn</span>
            </div>
          </div>

          <div className="linkedin-content">

            <div className="linkedin-profile">
              <div className="linkedin-avatar">
                <img
                  src={linkedinImage}
                  alt="Rayan Khan LinkedIn profile"
                />
              </div>

              <div className="linkedin-identity">
                <h3>RAYAN KHAN</h3>
                <span>LinkedIn Professional</span>
                <small>CREATOR & WEB DEVELOPER</small>
              </div>
            </div>

            <div className="linkedin-main-number">
              <strong>662</strong>
              <span>followers and growing professionally</span>
            </div>

            <div className="linkedin-stats">
              {stats.map((stat, index) => (
                <motion.div
                  className="linkedin-stat"
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.12,
                    duration: 0.5,
                  }}
                >
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="linkedin-gallery-heading">
              <span>PROFESSIONAL JOURNEY</span>
              <span>01 — 03</span>
            </div>

            <div className="linkedin-gallery">
              <div className="linkedin-gallery-card linkedin-gallery-one">
                <FaLinkedinIn />
                <span>CREATIVITY</span>
                <small>Ideas into impact</small>
              </div>

              <div className="linkedin-gallery-card linkedin-gallery-two">
                <FaLinkedinIn />
                <span>DEVELOPMENT</span>
                <small>Building digital experiences</small>
              </div>

              <div className="linkedin-gallery-card linkedin-gallery-three">
                <FaLinkedinIn />
                <span>NETWORKING</span>
                <small>Connecting with people</small>
              </div>
            </div>

            <div className="linkedin-actions">
              <a
                href="https://www.linkedin.com/in/contactrayankhan"
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-follow"
              >
                Connect <ArrowUpRight size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/contactrayankhan"
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-watch"
              >
                <FaLinkedinIn /> View profile
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}