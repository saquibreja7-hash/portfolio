import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Tally from "./components/Tally";
import TallyProbe from "./components/TallyProbe";
import TapTally from "./components/TapTally";
import ScamGame from "./components/ScamGame";
import EntryPass from "./components/EntryPass";
import PhotoStack from "./components/PhotoStack";
import BrandMark from "./components/BrandMark";
import DelhiClock from "./components/DelhiClock";
import PhotoTile from "./components/PhotoTile";
import ContactQr, { QrSvg } from "./components/ContactQr";
import { Arrow } from "./components/icons";
import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";
import { contact, counts, currently, orgs, practiceAreas, record, samples, skills, workedWith, workGroups } from "./site-data";

const bySlug = new Map(caseStudies.map((cs) => [cs.slug, cs]));
const sides = new Map(
  workGroups.flatMap((group) => group.slugs).map((slug, i) => [slug, i % 2 === 0 ? "tl-left" : "tl-right"]),
);
const countTones = ["tile-sun", "", "tile-sage", "", "tile-ink", ""];
const meri = bySlug.get("meri-asmita")!;
const love = bySlug.get("lets-love")!;
const latest = articles[0];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Bento opening */}
        <section className="wrap bento" aria-label="Introduction">
          <div className="tile tile-sun b-intro">
            <p className="b-hello">Hello, I&apos;m</p>
            <h1>
              Saquib Jamil
              <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 8C48 3 92 10.5 150 6.5S252 4 297 8" pathLength={1} vectorEffect="non-scaling-stroke" />
              </svg>
            </h1>
            <p className="b-tagline">
              I work on trust and safety policy, advocacy and communications in India: coalition briefings,
              public campaigns, and tools for survivors.
            </p>
          </div>

          <PhotoTile />

          <Link href={`/work/${meri.slug}`} className="tile b-feature b-meri">
            <div className="b-feature-img">
              <Image src={meri.image} alt="" fill sizes="(max-width: 44rem) 100vw, 18rem" style={{ objectFit: "cover", objectPosition: "top" }} />
            </div>
            <div className="b-feature-text">
              <p className="tile-label">Product spotlight</p>
              <h2 className="tile-title">{meri.title}</h2>
              <p>Helps survivors of intimate image abuse generate a legally grounded takedown notice. Open source.</p>
              <span className="b-more">
                Case study <Arrow />
              </span>
            </div>
          </Link>

          <ScamGame />

          {currently ? (
            <div className="tile b-writing">
              <p className="tile-label">Currently {currently.kind.toLowerCase()}</p>
              <div>
                <p className="b-writing-title">{currently.title}</p>
                {currently.by && <p className="b-sub">{currently.by}</p>}
              </div>
            </div>
          ) : (
            <Link href={`/blog/${latest.slug}`} className="tile b-writing">
              <p className="tile-label">Latest writing</p>
              <div>
                <p className="b-writing-title tile-title">{latest.title}</p>
                <p className="b-sub">{latest.date}</p>
              </div>
              <Arrow className="tile-arrow tile-go" />
            </Link>
          )}

          <div className="tile b-now">
            <div>
              <p className="tile-label">Currently</p>
              <p className="b-now-title" style={{ marginBlockStart: "0.5rem" }}>Project Coordinator, Trust &amp; Safety</p>
              <p className="b-now-org">Centre for Social Research</p>
            </div>
            <DelhiClock />
          </div>

          <PhotoStack />

          <EntryPass qr={<QrSvg />} />

          <Link href={`/work/${love.slug}`} className="tile tile-ink b-feature b-love">
            <div className="b-feature-img">
              <Image src={love.image} alt="" fill sizes="(max-width: 44rem) 100vw, 18rem" style={{ objectFit: "cover", objectPosition: "top" }} />
            </div>
            <div className="b-feature-text">
              <p className="tile-label">Product spotlight</p>
              <h2 className="tile-title">{love.title}</h2>
              <p>A private couples app I built and run on Google Play.</p>
            </div>
            <Arrow className="tile-arrow tile-go" />
          </Link>

          <div className="tile tile-sage b-connect">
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

          <TapTally />

          <div className="tile b-orgs">
            <div>
              <p className="tile-label">Worked with</p>
              <p className="b-sub">
                Technology companies I&apos;ve worked with through the Trust and Safety India Festival and the Centre
                for Social Research.
              </p>
            </div>
            <ul className="logos">
              {workedWith.map((org) => (
                <li key={org.name} className={"wordmark" in org ? "is-wordmark" : undefined}>
                  {"icon" in org && <BrandMark icon={org.icon} />}
                  <span className={"wordmark" in org ? "sr-only" : undefined}>{org.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work timeline */}
        <section id="work" className="wrap section" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title">Work</h2>
          <p className="section-intro">{caseStudies.length} case studies in three chapters, policy and advocacy first.</p>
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
                          <ViewTransition name={`work-${cs.slug}`}>
                            <span className="tl-shot">
                              <Image src={cs.image} alt="" fill sizes="(max-width: 48rem) 90vw, 27rem" style={{ objectFit: "cover" }} />
                            </span>
                          </ViewTransition>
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
                I work on trust and safety in India from the policy and communications side. At the Centre for
                Social Research I serve as secretariat for the Alliance for Cyber Trust and Safety, India&apos;s
                first multi-stakeholder cyber trust and safety coalition, and write the briefing documents and
                position papers its 16 member organisations put their name to.
              </p>
              <p>
                Before that I was CSR&apos;s Communications Associate. I delivered communications for TASI 2025, which
                brought 500+ attendees and 100+ speakers from 15+ countries to New Delhi, produced the annual
                report and quarterly newsletters, and ran campaigns for 16 Days of Activism, Human Rights Day and
                CSW. CSR&apos;s LinkedIn following grew from 7,000 to 17,500 in that time.
              </p>
              <p>
                I also handle survivor-facing StopNCII.org cases and wrote the trauma-informed guides that explain
                the reporting pathways. That work led to Meri Asmita, an open-source platform that helps survivors
                of intimate image abuse generate a legally grounded takedown notice.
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
              <h3>Organisations</h3>
              <p style={{ color: "var(--ink-2)" }}>{orgs.join(", ")}.</p>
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
                <TallyProbe total={item.marks} label={item.label} unit={item.unit}>
                  <Tally count={item.marks} seed={i} />
                </TallyProbe>
              </figure>
            ))}
          </div>
          <p className="count-note">
            Point at any group of marks to see which five it stands for. Where a figure ends in a plus, the marks
            show the round number before it.
          </p>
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

        {/* Contact */}
        <section id="contact" className="wrap section" aria-labelledby="contact-title">
          <div className="tile tile-sun contact-card">
            <h2 id="contact-title" className="section-title">Get in touch</h2>
            <p className="section-intro">
              I&apos;m interested in trust and safety policy, advocacy and communications roles, and in
              communications roles more widely. Based in New Delhi and open to remote work or relocation.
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
