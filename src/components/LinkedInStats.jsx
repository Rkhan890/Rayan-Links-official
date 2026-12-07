import linkedinImage from "../assets/linkedin.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import "./LinkedInStats.css";

const stats = [
  { value: "500+", label: "CONNECTIONS" },
  { value: "662", label: "FOLLOWERS" },
  { value: "1", label: "POST DAILY" },
];

export default function LinkedInStats() {
  return (
    <section className="linkedin-section" id="linkedin-stats">
      <div className="linkedin-container">
        <motion.div
          className="linkedin-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="linkedin-card-glow" />

          <div className="linkedin-card-top">
            <div className="linkedin-profile">
              <div className="linkedin-avatar">
                <img src={linkedinImage} alt="Rayan Khan LinkedIn Profile" />
              </div>

              <div className="linkedin-identity">
                <span className="linkedin-name">RAYAN KHAN</span>
                <span className="linkedin-handle">
                  LINKEDIN PROFESSIONAL
                </span>
                <span className="linkedin-role">
                  CREATOR & WEB DEVELOPER
                </span>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/contactrayankhan"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-profile-link"
              aria-label="Visit LinkedIn profile"
            >
              <FaLinkedinIn />
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="linkedin-divider" />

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
                <span className="linkedin-stat-value">
                  {stat.value}
                </span>

                <span className="linkedin-stat-label">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="linkedin-card-bottom">
            <span>BUILDING PROFESSIONAL CONNECTIONS</span>
            <span className="linkedin-period">
              ACTIVE EVERY DAY
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
