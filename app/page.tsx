import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Tally from "./components/Tally";
import ContactQr from "./components/ContactQr";
import TapCounter from "./components/TapCounter";
import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";
import { contact, counts, practiceAreas, record, samples, skills, workGroups } from "./site-data";

const bySlug = new Map(caseStudies.map((cs) => [cs.slug, cs]));

const countTones = ["tile-sun", "", "tile-ink", "", "tile-blue", ""];
const feature = bySlug.get("meri-asmita")!;

function Arrow({ className = "tile-arrow" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function CountItem({ item, index }: { item: (typeof counts)[number]; index: number }) {
  return (
    <figure className={`tile count-item ${countTones[index % countTones.length]} ${item.marks > 100 ? "count-wide" : ""}`}>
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
      <Tally count={item.marks} seed={index} />
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="wrap bento" aria-label="Introduction">
          <div className="tile tile-blue b-intro">
            <p className="b-hello">Hello, I&apos;m Saquib Jamil.</p>
            <h1>I run trust and safety programmes and build the systems behind them.</h1>
          </div>

          <div className="tile b-photo">
            <Image
              src="/photo.jpg"
              alt="Saquib Jamil"
              fill
              priority
              sizes="(max-width: 64rem) 50vw, 18rem"
              style={{ objectFit: "cover", objectPosition: "center 20%" }}
            />
            <span className="b-place">New Delhi, India</span>
          </div>

          <div className="tile tile-sun b-open">
            <p className="b-open-title">Open to operations and trust and safety roles.</p>
            <p className="b-open-links">
              <a href={`mailto:${contact.email}`}>
                Email me <Arrow />
              </a>
              <a href={contact.resume} download>Resume (PDF)</a>
            </p>
          </div>

          <TapCounter />

          <div className="tile tile-ink b-now">
            <p className="tile-label">Currently</p>
            <div>
              <p className="b-now-title">Project Coordinator, Trust &amp; Safety</p>
              <p className="b-now-org">Centre for Social Research</p>
            </div>
          </div>

          <Link href={`/work/${feature.slug}`} className="tile tile-ink b-feature">
            <div className="b-feature-img">
              <Image
                src={feature.image}
                alt=""
                fill
                priority
                sizes="(max-width: 64rem) 100vw, 36rem"
                style={{ objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div className="b-feature-text">
              <p className="tile-label">A product I built</p>
              <h2>{feature.title}</h2>
              <p>{feature.proof}.</p>
            </div>
            <Arrow className="tile-arrow tile-go" />
          </Link>

          <Link href="/work/csr-communications" className="tile tile-coral b-grow">
            <p className="tile-label">CSR on LinkedIn</p>
            <div className="b-bars" aria-hidden="true">
              <span style={{ blockSize: "40%" }} />
              <span style={{ blockSize: "100%" }} />
            </div>
            <p className="b-grow-fig">
              7,000 to 17,500
              <small>followers</small>
            </p>
            <Arrow className="tile-arrow tile-go" />
          </Link>

          <div className="tile tile-white b-qr">
            <ContactQr />
          </div>

          <Link href="/work/grosafe-india" className="tile b-reach">
            <p className="b-reach-text">
              <strong>100+</strong> digital-safety sessions with GroSafe India, reaching{" "}
              <strong>2,000+</strong> students. One mark per session.
            </p>
            <Tally count={100} seed={5} />
            <Arrow className="tile-arrow tile-go" />
          </Link>
        </section>

        <section className="wrap section" aria-labelledby="count-title">
          <h2 id="count-title" className="section-title">Keeping count</h2>
          <p className="section-intro">
            One pen mark for each organisation, village, session and person behind the work on this page.
          </p>
          <div className="count-grid">
            {counts.map((item, i) => (
              <CountItem key={item.label + item.text} item={item} index={i} />
            ))}
          </div>
          <p className="count-note">Where a figure ends in a plus, the marks show the round number before it.</p>
        </section>

        <section id="work" className="wrap section" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title">Work</h2>
          <p className="section-intro">{caseStudies.length} case studies, grouped by the kind of work.</p>
          {workGroups.map((group, g) => (
            <div key={group.title} className="work-group">
              <div className="work-group-head">
                <h3>{group.title}</h3>
                <Tally count={group.slugs.length} seed={g} />
              </div>
              <div className="work-list">
                {group.slugs.map((slug) => {
                  const cs = bySlug.get(slug);
                  if (!cs) return null;
                  return (
                    <article key={slug} className="work-item">
                      <Link href={`/work/${cs.slug}`} className="work-shot" tabIndex={-1} aria-hidden="true">
                        <Image
                          src={cs.image}
                          alt=""
                          fill
                          sizes="(max-width: 44rem) 100vw, (max-width: 60rem) 50vw, 26rem"
                          style={{ objectFit: "cover" }}
                        />
                      </Link>
                      <div className="work-body">
                        <h4>
                          <Link href={`/work/${cs.slug}`}>{cs.title}</Link>
                        </h4>
                        <p>{cs.proof}.</p>
                        <p className="work-role">{cs.role}</p>
                        {cs.link && (
                          <p className="work-live">
                            <a href={cs.link} target="_blank" rel="noopener noreferrer" className="pen-link">
                              {new URL(cs.link).hostname}
                            </a>
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <section id="record" className="wrap section" aria-labelledby="record-title">
          <h2 id="record-title" className="section-title">Record</h2>
          <p className="section-intro">Work and study, most recent first.</p>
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

        <section id="practice" className="wrap section" aria-labelledby="practice-title">
          <h2 id="practice-title" className="section-title">How I operate</h2>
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

        <section id="samples" className="wrap section" aria-labelledby="samples-title">
          <h2 id="samples-title" className="section-title">Design and communications samples</h2>
          <p className="section-intro">950+ assets across campaigns, events and brand design.</p>
          <div className="samples">
            {samples.map((sample) => (
              <Link key={sample.href} href={sample.href}>
                <div className="sample-img">
                  <Image
                    src={sample.image}
                    alt=""
                    fill
                    sizes="(max-width: 44rem) 100vw, 24rem"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <h3>{sample.title}</h3>
                <p>{sample.text}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="writing" className="wrap section" aria-labelledby="writing-title">
          <h2 id="writing-title" className="section-title">Writing</h2>
          <p className="section-intro">
            Articles on trust and safety, AI governance, online harms and digital rights.
          </p>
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

        <section id="contact" className="wrap section" aria-labelledby="contact-title">
          <div className="tile tile-blue contact-card">
            <h2 id="contact-title" className="section-title">Get in touch</h2>
            <p className="section-intro">
              I&apos;m interested in operations, programme, trust and safety, community, partnerships and
              product-operations roles in technology and mission-driven organisations.
            </p>
            <a href={`mailto:${contact.email}`} className="contact-email">{contact.email}</a>
            <ul className="contact-lines">
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
              <li>
                <a href={contact.resume} download>Resume (PDF)</a>
              </li>
              <li>{contact.location}</li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
