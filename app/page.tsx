import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Tally from "./components/Tally";
import ContactQr from "./components/ContactQr";
import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";
import { contact, counts, practiceAreas, record, samples, skills, workGroups } from "./site-data";

const bySlug = new Map(caseStudies.map((cs) => [cs.slug, cs]));
const smallCounts = counts.filter((c) => c.marks <= 100);
const wideCounts = counts.filter((c) => c.marks > 100);

function CountItem({ item, index, wide = false }: { item: (typeof counts)[number]; index: number; wide?: boolean }) {
  return (
    <figure className={wide ? "count-item count-wide" : "count-item"}>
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
        <section className="wrap intro" aria-label="Introduction">
          <h1>I run trust and safety programmes and build the systems behind them.</h1>
          <div className="intro-body">
            <div className="intro-photo">
              <Image
                src="/photo.jpg"
                alt="Saquib Jamil"
                fill
                priority
                sizes="(max-width: 44rem) 9rem, 13rem"
                style={{ objectFit: "cover", objectPosition: "center 25%" }}
              />
            </div>
            <div>
              <p className="intro-lede">
                I&apos;m a Project Coordinator at the Centre for Social Research in New Delhi, where I
                coordinate the Trust and Safety India Festival and run the secretariat of the 16-member
                ACTS coalition. I also build products, including Meri Asmita and Let&apos;s Love.
              </p>
              <p className="intro-lede">
                <span className="intro-open">
                  Open to operations and trust and safety roles.
                  <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      d="M2 7.5C31 3.5 58 9.5 96 5.5S160 4 198 7.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </span>
              </p>
              <p className="intro-links">
                <a href={`mailto:${contact.email}`} className="pen-link">{contact.email}</a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="pen-link">LinkedIn</a>
                <a href={contact.resume} download className="pen-link">Resume (PDF)</a>
              </p>
            </div>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="count-title">
          <h2 id="count-title" className="section-title">Keeping count</h2>
          <p className="section-intro">
            One pen mark for each organisation, village, session and person behind the work on this page.
          </p>
          <div className="count-small">
            {smallCounts.map((item, i) => (
              <CountItem key={item.label + item.text} item={item} index={i} />
            ))}
          </div>
          {wideCounts.map((item, i) => (
            <CountItem key={item.label + item.text} item={item} index={i + smallCounts.length} wide />
          ))}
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
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
