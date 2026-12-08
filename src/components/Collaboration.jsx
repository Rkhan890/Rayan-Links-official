import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import "./Collaboration.css";

export default function Collaboration() {
  return (
    <section className="collaboration" id="contact">
      <div className="collaboration-inner">

        <motion.div
          className="collaboration-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >

          <div className="collaboration-top">
            <span className="collaboration-label">
              03 / LET'S CONNECT
            </span>

            <span className="collaboration-availability">
              <span className="availability-dot" />
              OPEN TO OPPORTUNITIES
            </span>
          </div>

          <span className="collaboration-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2 className="collaboration-title">
            LET'S CREATE
            <span> SOMETHING</span>
            <br />
            <span className="collaboration-highlight">
              GREAT.
            </span>
          </h2>

          <p className="collaboration-description">
            Have an idea, a project or an opportunity?
            Let's connect and create something meaningful
            together.
          </p>

          <div className="collaboration-actions">

            <a
              href="mailto:rayanofficial123@gmail.com"
              className="collaboration-button email-button"
            >
              <Mail size={18} />
              <span>EMAIL ME</span>
              <ArrowUpRight size={19} />
            </a>

            <a
              href="https://wa.me/917007429083"
              target="_blank"
              rel="noopener noreferrer"
              className="collaboration-button whatsapp-button"
            >
              <FaWhatsapp size={21} />
              <span>CHAT ON WHATSAPP</span>
              <ArrowUpRight size={19} />
            </a>

          </div>

          <a
            href="mailto:rayanofficial123@gmail.com"
            className="collaboration-email"
          >
            rayanofficial123@gmail.com
          </a>

        </motion.div>

        <div className="collaboration-bottom">
          <span>RAYAN KHAN</span>
          <span>BUILT WITH PASSION. MADE WITH PURPOSE.</span>
        </div>

      </div>
    </section>
  );
}