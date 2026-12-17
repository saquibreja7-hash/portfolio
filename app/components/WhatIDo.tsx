"use client";
import { motion } from "framer-motion";

const services = [
  {
    emoji: "🗂️",
    title: "Programme Delivery",
    desc: "Scopes, logistics, run-of-show and clean closure. Plans that actually land on the day.",
  },
  {
    emoji: "🤝",
    title: "Stakeholder Operations",
    desc: "Briefings, meeting cadence and follow-through across coalitions, partners and sponsors.",
  },
  {
    emoji: "🛡️",
    title: "Trust & Safety",
    desc: "Safeguarding, moderation and survivor-support escalations handled with care.",
  },
  {
    emoji: "🛠️",
    title: "Product & Process Building",
    desc: "Workflows, internal tools and live products, from requirements to production support.",
  },
];

export default function WhatIDo() {
  return (
    <section id="about" className="wid-section">
      <div className="wid-inner">
        <motion.div
          className="wid-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="sec-title">What I Do</h2>
          <p className="sec-lede">
            I bring structure to complex programmes: defining the next action, keeping stakeholders
            aligned, tracking dependencies, and moving work from planning through delivery.
          </p>
        </motion.div>

        <div className="wid-grid">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="wid-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <span className="wid-emoji" aria-hidden="true">{s.emoji}</span>
              <h3 className="font-display">{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="wid-bio"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p>
            At the Centre for Social Research, I coordinate trust and safety work involving technology
            companies, policymakers, researchers, civil-society organisations, schools, NGOs and
            international partners. Communication is part of the operating system: clear briefs, meeting
            notes, action trackers, outreach, reporting and escalation paths.
          </p>
          <p>
            I also build and ship products. Meri Asmita turns a difficult NCII reporting journey into a
            privacy-preserving workflow, while Let&apos;s Love is a live consumer app on Google Play. Both
            sharpen how I think about users, systems, trade-offs and release discipline.
          </p>
        </motion.div>
      </div>

      <style>{`
        .wid-section { background: var(--bg-warm); padding: 96px 20px; }
        .wid-inner { max-width: 1152px; margin: 0 auto; }
        .wid-head { text-align: center; margin-bottom: 48px; }
        .wid-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
        .wid-card {
          background: var(--card); border: 1px solid var(--hairline); border-radius: 20px;
          padding: 30px 24px; text-align: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .wid-card:hover { transform: translateY(-4px); box-shadow: 0 16px 34px var(--shadow); }
        .wid-emoji { display: inline-block; font-size: 38px; line-height: 1; margin-bottom: 16px; transition: transform 0.3s ease; }
        .wid-card:hover .wid-emoji { transform: scale(1.15) rotate(-6deg); }
        .wid-card h3 { font-size: 20px; font-weight: 700; color: var(--dark); margin-bottom: 10px; }
        .wid-card p { font-size: 15px; line-height: 1.55; color: var(--muted); }
        .wid-bio {
          display: grid; grid-template-columns: 1fr 1fr; gap: 32px;
          max-width: 960px; margin: 48px auto 0;
        }
        .wid-bio p { font-size: 15px; line-height: 1.75; color: var(--muted); }
        @media (max-width: 1024px) { .wid-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) {
          .wid-grid, .wid-bio { grid-template-columns: 1fr; }
          .wid-bio { gap: 16px; }
        }
      `}</style>
    </section>
  );
}
