
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./MyWork.css";

const items = [
  {
    type: "skill",
    title: "REEL CREATOR",
    label: "CREATIVE SKILL",
  },
  {
    type: "skill",
    title: "WEB DEVELOPER",
    label: "TECHNOLOGY",
  },
  {
    type: "project",
    title: "KING MOVIE TRACKER",
    label: "LIVE PROJECT",
    link: "https://movie-tracker-ldko.vercel.app/",
  },
  {
    type: "project",
    title: "SRK BOX OFFICE ARCHIVE",
    label: "LIVE PROJECT",
    link: "https://srk-box-office-archive.vercel.app/",
  },
  {
    type: "project",
    title: "RESUMORA AI",
    label: "LIVE PROJECT",
    link: "https://resumora-ai.vercel.app",
  },
  {
    type: "skill",
    title: "VIDEOGRAPHER",
    label: "VISUAL STORYTELLING",
  },
  {
    type: "skill",
    title: "VIDEO EDITOR",
    label: "POST PRODUCTION",
  },
];

function WorkItem({ item, index, duplicate = false }) {
  const content = (
    <>
      <span className="work-number">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="work-item-content">
        <span className="work-item-label">{item.label}</span>
        <span className="my-work-item-title">{item.title}</span>
      </span>

      {item.type === "project" && (
        <ArrowUpRight className="work-arrow" aria-hidden="true" />
      )}

      <span className="work-divider" aria-hidden="true" />
    </>
  );

  if (item.type === "project") {
    return (
      <a
        className="my-work-item project-item"
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={duplicate ? -1 : 0}
        aria-label={`Visit ${item.title}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className="my-work-item skill-item">
      {content}
    </div>
  );
}

export default function MyWork() {
  return (
    <section className="my-work" id="work">
      <div className="my-work-inner">
        <div className="section-heading">
          <span>02 / WHAT I DO</span>
          <span className="section-heading-line" />
        </div>

        <motion.div
          className="my-work-heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="my-work-title-wrap">
            <span className="my-work-eyebrow">
              CREATIVE PORTFOLIO
            </span>

            <h2>
              MY <span>WORK.</span>
            </h2>
          </div>

          <p>
            Creativity, technology and visual storytelling.
            Different skills, one creative vision.
          </p>
        </motion.div>
      </div>

      <div className="my-work-marquee">
        <div className="my-work-track">
          {[0, 1].map((group) => (
            <div
              className="my-work-group"
              key={group}
              aria-hidden={group === 1}
            >
              {items.map((item, index) => (
                <WorkItem
                  item={item}
                  index={index}
                  duplicate={group === 1}
                  key={`${group}-${index}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="my-work-bottom">
        <span>CREATIVITY IN MOTION</span>

        <a
          href="https://github.com/Rkhan890"
          target="_blank"
          rel="noopener noreferrer"
        >
          EXPLORE MY PROJECTS
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
