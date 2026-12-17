import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Tally from "./components/Tally";
import TapCounter from "./components/TapCounter";
import ContactQr from "./components/ContactQr";
import { Arrow } from "./components/icons";
import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";
import { contact, counts, orgs, practiceAreas, record, samples, skills, workGroups } from "./site-data";

const bySlug = new Map(caseStudies.map((cs) => [cs.slug, cs]));
const sides = new Map(
  workGroups.flatMap((group) => group.slugs).map((slug, i) => [slug, i % 2 === 0 ? "tl-left" : "tl-right"]),
);
const countTones = ["tile-sun", "", "tile-sage", "", "tile-ink", ""];
const feature = bySlug.get("meri-asmita")!;

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Bento opening */}
        <section className="wrap bento" aria-label="Introduction">
          <div className="tile tile-sun b-intro">
            <p className="b-hello">Hello, I&apos;m</p>
            <h1>Saquib Jamil</h1>
            <p className="b-tagline">I run trust and safety programmes and build the systems behind them.</p>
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
            <span className="b-place">New Delhi, India</span>
          </div>

          <Link href={`/work/${feature.slug}`} className="tile b-feature">
            <div className="b-feature-img">
              <Image src={feature.image} alt="" fill sizes="(max-width: 44rem) 100vw, 18rem" style={{ objectFit: "cover", objectPosition: "top" }} />
            </div>
            <div className="b-feature-text">
              <h2 className="tile-title">{feature.title}</h2>
              <p>A trauma-informed NCII reporting platform I founded. Selected for Cloudflare for Startups.</p>
              <span className="b-more">
                Case study <Arrow />
              </span>
            </div>
          </Link>

          <TapCounter />

          <Link href="/work/csr-communications" className="tile b-grow">
            <p className="tile-label">CSR on LinkedIn</p>
            <div className="b-bars" aria-hidden="true">
              <span style={{ blockSize: "40%", background: "var(--ink)" }} />
              <span style={{ blockSize: "100%", background: "var(--ink)" }} />
            </div>
            <p className="b-fig">
              7,000 to 17,500
              <small>followers</small>
            </p>
            <Arrow className="tile-arrow tile-go" />
          </Link>

          <div className="tile b-now">
            <p className="tile-label">Currently</p>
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
            <div>
              <p className="tile-label tile-title">GroSafe India</p>
              <p className="b-sub">Digital-safety sessions in schools and NGOs</p>
            </div>
            <div className="b-nums">
              <div>
                <strong>100+</strong>
                <span>sessions</span>
              </div>
              <div>
                <strong>2,000+</strong>
                <span>students</span>
              </div>
            </div>
            <Arrow className="tile-arrow tile-go" />
          </Link>

          <Link href="/work/tasi-2026" className="tile tile-ink b-tasi">
            <div>
              <p className="tile-label tile-title">TASI 2026 platform</p>
              <p className="b-sub">Registration, ticketing and QR check-in. I built it and run it.</p>
            </div>
            <span className="b-more" style={{ paddingBlockStart: 0 }}>Case study</span>
            <Arrow className="tile-arrow tile-go" />
          </Link>

          <div className="tile b-orgs">
            <p className="tile-label">Worked with</p>
            <ul>
              {orgs.map((org) => (
                <li key={org}>{org}</li>
              ))}
            </ul>
          </div>

          <div className="tile tile-sun b-connect">
            <p className="tile-label">Contact</p>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>Email <Arrow /></a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              </li>
              <li>
                <a href={contact.resume} download>Resume (PDF)</a>
              </li>
            </ul>
          </div>
        </section>

        {/* Work timeline */}
        <section id="work" className="wrap section" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title">Work</h2>
          <p className="section-intro">{caseStudies.length} case studies in three chapters.</p>
          <div className="tl">
            <div className="tl-line" aria-hidden="true"><span /></div>
            {workGroups.map((group) => (
              <div key={group.title}>
                <h3 className="tl-chapter">{group.title}</h3>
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
                          <span className="tl-body">
                            <span className="tl-cat">{cs.category}</span>
                            <h4>{cs.title}</h4>
                            <p>{cs.proof}.</p>
                          </span>
                        </Link>
                      </article>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* What I do */}
        <section id="about" className="wrap section" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">What I do</h2>
          <div className="practice">
            <div className="practice-prose">
              <p>
                I bring structure to complex programmes: defining the next action, keeping stakeholders
                aligned, tracking dependencies, documenting decisions, and moving work from planning
                through delivery and follow-up.
              </p>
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
            <div className="practice-aside">
              <h3>What I take on</h3>
              <ul className="plain-list">
                {practiceAreas.map((area) => (
                  <li key={area.title}>
                    <strong>{area.title}</strong>
                    <span>{area.text}</span>
                  </li>
                ))}
              </ul>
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

        {/* Keeping count */}
        <section className="wrap section" aria-labelledby="count-title">
          <h2 id="count-title" className="section-title">Keeping count</h2>
          <p className="section-intro">
            One pen mark for each organisation, village, session and person behind the work on this page.
          </p>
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
        </section>

        {/* Experience and education */}
        <section id="record" className="wrap section" aria-labelledby="record-title">
          <h2 id="record-title" className="section-title">Experience and education</h2>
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
        </section>

        {/* Samples */}
        <section id="samples" className="wrap section" aria-labelledby="samples-title">
          <h2 id="samples-title" className="section-title">Design and communications samples</h2>
          <p className="section-intro">950+ assets across campaigns, events and brand design.</p>
          <div className="samples">
            {samples.map((sample) => (
              <Link key={sample.href} href={sample.href}>
                <div className="sample-img">
                  <Image src={sample.image} alt="" fill sizes="(max-width: 44rem) 100vw, 24rem" style={{ objectFit: "cover" }} />
                </div>
                <h3>{sample.title}</h3>
                <p>{sample.text}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="wrap section" aria-labelledby="writing-title">
          <h2 id="writing-title" className="section-title">Writing</h2>
          <p className="section-intro">Articles on trust and safety, AI governance, online harms and digital rights.</p>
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
            <Link href="/blog" className="pen-link">All writing</Link>
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="wrap section" aria-labelledby="contact-title">
          <div className="tile tile-sun contact-card">
            <h2 id="contact-title" className="section-title">Get in touch</h2>
            <p className="section-intro">
              I&apos;m interested in operations, programme, trust and safety, community, partnerships and
              product-operations roles in technology and mission-driven organisations.
            </p>
            <a href={`mailto:${contact.email}`} className="contact-email">{contact.email}</a>
            <div className="contact-rest">
              <ul className="contact-lines">
                <li>
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                </li>
                <li>
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/saquibjamil</a>
                </li>
                <li>
                  <a href={contact.resume} download>Download resume (PDF)</a>
                </li>
                <li>{contact.location}</li>
              </ul>
              <ContactQr />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
