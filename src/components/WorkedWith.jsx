import { motion } from "framer-motion";
import "./WorkedWith.css";

const brands = [
  "INSTAGRAM",
  "X / TWITTER",
  "LINKEDIN",
  "GITHUB",
  "KING MOVIE TRACKER",
  "SRK BOX OFFICE ARCHIVE",
  "RESUMORA AI",
];

export default function WorkedWith() {
  return (
    <section className="worked-section">
      <div className="worked-heading">
        <span>MY DIGITAL PRESENCE</span>
        <span>AND MY PROJECTS</span>
      </div>

      <div className="worked-marquee">
        <motion.div
          className="worked-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 25,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[...brands, ...brands].map((brand, index) => (
            <div className="worked-item" key={index}>
              <span>{brand}</span>
              <i />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="worked-bottom-line" />
    </section>
  );
}