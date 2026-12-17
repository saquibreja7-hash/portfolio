import Image from "next/image";
import Link from "next/link";
import { Briefcase, Download, Mail, Phone } from "lucide-react";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Tally from "./components/Tally";
import TapCounter from "./components/TapCounter";
import HeartTile from "./components/HeartTile";
import { Arrow, LinkedInIcon } from "./components/icons";
import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";
import { contact, counts, orgs, practiceAreas, record, samples, skills, workGroups } from "./site-data";

const bySlug = new Map(caseStudies.map((cs) => [cs.slug, cs]));
const sides = new Map(
  workGroups.flatMap((group) => group.slugs).map((slug, i) => [slug, i % 2 === 0 ? "tl-left" : "tl-right"]),
);
const countTones = ["tile-sun", "tile-card", "tile-sage", "tile-card", "tile-ink", "tile-card"];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Bento opening */}
        <section className="wrap bento" aria-label="Introduction">
          <div className="tile tile-sun b-intro">
            <p className="b-hello">👋 Hello, I&apos;m</p>
            <h1>Saquib Jamil</h1>
            <p className="b-tagline">I run trust and safety programmes and build the systems behind them.</p>
            <p className="chips">
              <span>Operations</span>
              <span>Trust &amp; Safety</span>
              <span>Product Builder</span>
            </p>
          </div>

          <div className="tile b-photo">
            <Image
              src="/photo-cutout.png"
              alt="Saquib Jamil"
              fill
              priority
              sizes="(max-width: 44rem) 100vw, (max-width: 64rem) 33vw, 18rem"
              style={{ objectFit: "cover", objectPosition: "center bottom" }}
            />
            <span className="sparkle" style={{ top: "7%", left: "11%", fontSize: "1.5rem" }} aria-hidden="true">✨</span>
            <span className="sparkle" style={{ top: "22%", right: "13%", fontSize: "1rem" }} aria-hidden="true">⭐</span>
            <span className="b-place">📍 New Delhi, India</span>
          </div>

          <Link href="/work/meri-asmita" className="tile b-feature">
            <span className="sparkle" style={{ top: "0.9rem", right: "1rem", fontSize: "1.35rem" }} aria-hidden="true">✨</span>
            <div className="b-feature-body">
              <span className="b-feature-emoji" aria-hidden="true">🛡️</span>
              <div>
                <h2>Meri Asmita</h2>
                <p>Trauma-informed NCII reporting. Selected for Cloudflare for Startups.</p>
              </div>
            </div>
            <span className="b-more">
              Check it out <Arrow />
            </span>
          </Link>

          <TapCounter />

          <HeartTile />

          <div className="tile b-now">
            <p className="b-now-head">
              <Briefcase aria-hidden="true" /> Currently
            </p>
            <div className="b-now-row">
              <div className="b-now-thumb">
                <Image src="/gallery/tasi-cover.png" alt="" fill sizes="4rem" style={{ objectFit: "cover" }} />
              </div>
              <div>
                <p className="b-now-title">Project Coordinator, Trust &amp; Safety</p>
                <p className="b-now-org">Centre for Social Research</p>
              </div>
            </div>
          </div>

          <Link href="/work/grosafe-india" className="tile tile-sage b-reach">
            <div className="b-stack" aria-hidden="true">
              <span />
              <span />
              <span>
                <b>🏫</b>
                GroSafe
              </span>
            </div>
            <div>
              <p className="tile-label">GroSafe India</p>
              <p className="tile-sub">Digital-safety outreach</p>
            </div>
            <div className="b-nums">
              <div>
                <strong>100+</strong>
                <span>sessions</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>2,000+</strong>
                <span>students</span>
              </div>
            </div>
          </Link>

          <Link href="/work/tasi-2026" className="tile b-ticket">
            <div>
              <p className="b-ticket-head">
                <span aria-hidden="true">🎪</span>
                <span className="tile-label">TASI 2026 platform</span>
              </p>
              <p className="tile-sub">Registration, ticketing and QR check-in. I built it.</p>
            </div>
            <div className="b-pass">
              <span className="b-pass-icon" aria-hidden="true">🎫</span>
              <span>
                <b>Entry pass</b>
                <small>Tap to view the case study</small>
              </span>
              <Arrow />
            </div>
          </Link>

          <a href="#organisations" className="tile tile-card b-orgs">
            <p className="b-orgs-head">
              <span className="tile-label">Worked with</span>
              <span className="tile-sub">+{orgs.length - 4} more</span>
            </p>
            <div className="b-orgs-grid">
              {orgs.slice(0, 4).map((org) => (
                <span key={org.mark}>{org.mark}</span>
              ))}
            </div>
          </a>

          <div className="tile b-connect">
            <p className="tile-label">Let&apos;s connect</p>
            <div className="b-connect-grid">
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`}><Mail /></a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} aria-label={`Call ${contact.phone}`}><Phone /></a>
              <a href={contact.resume} download aria-label="Download resume"><Download /></a>
            </div>
          </div>
        </section>

        {/* Work timeline */}
        <section id="work" className="band band-surface" aria-labelledby="work-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">The story so far...</span>
              <h2 id="work-title" className="section-title">Work &amp; Projects</h2>
            </div>
            <div className="tl">
              <div className="tl-line" aria-hidden="true"><span /></div>
              {workGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="tl-pill">{group.title}</h3>
                  {group.slugs.map((slug) => {
                    const cs = bySlug.get(slug);
                    if (!cs) return null;
                    return (
                      <div key={slug} className={`tl-row ${sides.get(slug)}`}>
                        <span className="tl-dot" aria-hidden="true" />
                        <article className="tl-card">
                          <Link href={`/work/${cs.slug}`}>
                            <span className="tl-shot">
                              <Image src={cs.image} alt="" fill sizes="(max-width: 48rem) 90vw, 27rem" style={{ objectFit: "cover" }} />
                            </span>
                            <span className="tl-cat">{cs.category}</span>
                            <h4 style={{ fontSize: "1.3125rem" }}>{cs.title}</h4>
                            <p>{cs.proof}.</p>
                            <span className="tl-more">
                              Read case study <Arrow />
                            </span>
                          </Link>
                        </article>
                      </div>
                    );
                  })}
                </div>
              ))}
              <p className="tl-end">More to come...</p>
            </div>
          </div>
        </section>

        {/* What I do */}
        <section id="about" className="band band-warm" aria-labelledby="about-title">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="about-title" className="section-title">What I Do</h2>
              <p className="section-intro">
                I bring structure to complex programmes: defining the next action, keeping stakeholders
                aligned, tracking dependencies, and moving work from planning through delivery.
              </p>
            </div>
            <div className="do-grid">
              {practiceAreas.map((area) => (
                <div key={area.title} className="do-card">
                  <span className="do-emoji" aria-hidden="true">{area.emoji}</span>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </div>
              ))}
            </div>
            <div className="do-bio">
              <p>
                At the Centre for Social Research, I coordinate trust and safety work involving technology
                companies, policymakers, researchers, civil-society organisations, schools, NGOs, and
                international partners. Communication is part of the operating system: clear briefs,
                meeting notes, action trackers, outreach, reporting, and escalation paths.
              </p>
              <p>
                I also build and ship products. Meri Asmita turns a difficult NCII reporting journey into
                a privacy-preserving workflow, while Let&apos;s Love is a live consumer app on Google Play.
                Both sharpen how I think about users, systems, trade-offs, release discipline, and
                continuous improvement.
              </p>
            </div>
          </div>
        </section>

        {/* Keeping count */}
        <section className="band" aria-labelledby="count-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">One pen mark for each one</span>
              <h2 id="count-title" className="section-title">Keeping Count</h2>
            </div>
            <div className="count-grid">
              {counts.map((item, i) => (
                <figure key={item.label + item.text} className={`tile count-item ${countTones[i % countTones.length]} ${item.marks > 100 ? "count-wide" : ""}`}>
                  <figcaption>
                    <span className="count-n">{item.label}</span>
                    <p>
                      {item.text}
                      {item.href && (
                        <>
                          {" "}
                          <Link href={item.href} className="pen-link">Case study</Link>
                        </>
                      )}
                    </p>
                  </figcaption>
                  <Tally count={item.marks} seed={i} />
                </figure>
              ))}
            </div>
            <p className="count-note">Where a figure ends in a plus, the marks show the round number before it.</p>
          </div>
        </section>

        {/* Experience */}
        <section id="record" className="band band-surface" aria-labelledby="record-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">Work and study, most recent first</span>
              <h2 id="record-title" className="section-title">Experience &amp; Education</h2>
            </div>
            <ol className="record">
              {record.map((item) => (
                <li key={item.title}>
                  <span className="record-when">{item.when}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="record-org">{item.org}</p>
                  </div>
                  <p className="record-desc">{item.desc}</p>
                </li>
              ))}
            </ol>
            <div className="tile tile-card skills-card">
              <h3>Skills</h3>
              <dl className="skills">
                {skills.map((skill) => (
                  <div key={skill.label} style={{ display: "contents" }}>
                    <dt>{skill.label}</dt>
                    <dd>{skill.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Samples */}
        <section id="samples" className="band band-warm" aria-labelledby="samples-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">950+ assets across campaigns, events and brand design</span>
              <h2 id="samples-title" className="section-title">Design &amp; Communications</h2>
            </div>
            <div className="samples">
              {samples.map((sample) => (
                <Link key={sample.href} href={sample.href} className="sample">
                  <div className="sample-img">
                    <Image src={sample.image} alt="" fill sizes="(max-width: 44rem) 100vw, 24rem" style={{ objectFit: "cover" }} />
                  </div>
                  <h3>{sample.title}</h3>
                  <p>{sample.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="band" aria-labelledby="writing-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">Trust and safety, AI governance and digital rights</span>
              <h2 id="writing-title" className="section-title">Writing</h2>
            </div>
            <ul className="post-list">
              {articles.slice(0, 3).map((article) => (
                <li key={article.slug}>
                  <time>{article.date}</time>
                  <div>
                    <h3>
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p>{article.excerpt}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="section-more">
              <Link href="/blog" className="btn">All writing</Link>
            </p>
          </div>
        </section>

        {/* Organisations */}
        <section id="organisations" className="band band-surface" aria-labelledby="orgs-title">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="orgs-title" className="section-title" style={{ fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 1.875rem)", fontWeight: 600 }}>
                Organisations I&apos;ve Worked With
              </h2>
            </div>
            <div className="org-grid">
              {orgs.map((org) => (
                <div key={org.mark} className="org" title={org.name}>
                  <b>{org.mark}</b>
                  <small>{org.note}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="band cta" aria-labelledby="cta-title">
          <div className="wrap">
            <h2 id="cta-title">Got a role or project in mind?</h2>
            <p>
              I&apos;m interested in operations, programme, trust and safety, community, partnerships and
              product-operations roles in technology and mission-driven organisations.
            </p>
            <div className="cta-actions">
              <a href={`mailto:${contact.email}`} className="btn btn-dark">Get in touch 👋</a>
              <a href={contact.resume} download className="btn btn-light">Download resume</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
