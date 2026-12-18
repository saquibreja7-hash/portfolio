import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";

export { contact, stack } from "./profile";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const siteSections = [
  { label: "Work", href: "/#work", group: "Pages" },
  { label: "About", href: "/#about", group: "Pages" },
  { label: "Experience", href: "/#record", group: "Pages" },
  { label: "Samples", href: "/#samples", group: "Pages" },
  { label: "Writing", href: "/blog", group: "Pages" },
  { label: "Contact", href: "/#contact", group: "Pages" },
];

export const galleryLinks = [
  { label: "Social Media Content", href: "/gallery/social-media-content", group: "Gallery" },
  { label: "Design Samples", href: "/gallery/design-samples", group: "Gallery" },
  { label: "Impact & Reports", href: "/gallery/impact-reports", group: "Gallery" },
  { label: "Writing Samples", href: "/gallery/writing-samples", group: "Gallery" },
  { label: "TASI Event Communications", href: "/gallery/social-media-content?sub=tasi-event-communications", group: "Gallery" },
  { label: "CSR News Posts", href: "/gallery/social-media-content?sub=csr-news-posts", group: "Gallery" },
  { label: "News & Research Posts", href: "/gallery/social-media-content?sub=news-research", group: "Gallery" },
  { label: "Awareness Campaigns", href: "/gallery/social-media-content?sub=awareness-campaigns", group: "Gallery" },
];

export const caseStudyLinks = caseStudies.map((cs) => ({
  label: cs.title,
  href: `/work/${cs.slug}`,
  group: "Case Studies",
  keywords: [cs.role, cs.category, cs.relevantFor],
}));

export const blogLinks = articles.map((article) => ({
  label: article.title,
  href: `/blog/${article.slug}`,
  group: "Writing",
  keywords: [article.excerpt, article.category, article.author],
}));

export const commandItems = [...siteSections, ...caseStudyLinks, ...galleryLinks, ...blogLinks];


/*
  Counts drawn as tally marks on the homepage. `marks` is the number of pen
  strokes drawn, so it must be the real floor of the figure shown in `label`.
*/
export const counts = [
  {
    marks: 15,
    label: "15+",
    unit: "countries",
    text: "countries represented at TASI 2025, where I delivered communications.",
    href: "/work/csr-communications",
  },
  {
    marks: 16,
    label: "16",
    unit: "organisations",
    text: "member organisations in the ACTS coalition. I write the briefings and position papers it puts its name to.",
    href: "/work/acts-secretariat",
  },
  {
    marks: 33,
    label: "33",
    unit: "villages",
    text: "villages in Alwar, Rajasthan, covered in field research on gender, water and climate change.",
  },
  {
    marks: 100,
    label: "100+",
    unit: "speakers",
    text: "speakers at TASI 2025, inaugurated by the External Affairs Minister of India.",
    href: "/work/tasi-2026",
  },
  {
    marks: 500,
    label: "500+",
    unit: "attendees",
    text: "attendees at TASI 2025 in New Delhi. I was one of a five-person core team.",
    href: "/work/tasi-2026",
  },
  {
    marks: 2000,
    label: "2,000+",
    unit: "students",
    text: "students aged 13 to 17 reached through 100+ GroSafe India sessions on online grooming.",
    href: "/work/grosafe-india",
  },
];

/* Timeline chapters. Each slug must exist in work/case-studies.ts. */
export const workGroups = [
  { title: "Policy & advocacy", slugs: ["acts-secretariat", "stop-ncii", "grosafe-india", "tasi-2026"] },
  { title: "Communications", slugs: ["csr-communications", "samsung-members"] },
  { title: "Products I built", slugs: ["meri-asmita", "lets-love"] },
];

/* Work, study and volunteering in one list, newest start date first. Taken from the resume. */
export const record = [
  {
    when: "2025 to now",
    title: "Project Coordinator, Trust & Safety",
    org: "Centre for Social Research",
    desc: "Secretariat for the 16-member ACTS coalition, writing its briefing documents and position papers. Coordinate TASI 2026, including sponsor correspondence with Google, Meta, Teleperformance, Booking.com, Snap and Microsoft. Handle survivor-facing StopNCII.org cases and wrote the redressal guides.",
  },
  {
    when: "2024 to 2025",
    title: "Communications Associate",
    org: "Centre for Social Research",
    desc: "Delivered communications for TASI 2025: 500+ attendees, 100+ speakers, 15+ countries. Grew CSR's LinkedIn following from 7,000 to 17,500, produced the Annual Report 2024 & 2025 and quarterly newsletters, and ran campaigns for 16 Days of Activism, Human Rights Day and CSW.",
  },
  {
    when: "2023",
    title: "Research Intern",
    org: "Centre for Social Research",
    desc: "Field research across 33 villages in Alwar, Rajasthan, on gender, water and climate change. Collected, cleaned and analysed data from 350+ respondents.",
  },
  {
    when: "2022 to 2024",
    title: "MA, Development Studies",
    org: "Dr. B R Ambedkar University, Delhi",
    desc: "7.34 CGPA. Dissertation on the socio-economic conditions of Muslims in Bihar.",
  },
  {
    when: "2022 to now",
    title: "Community Brand Ambassador",
    org: "Samsung India (voluntary)",
    desc: "Moderate the Samsung Members community for guideline compliance and user safety, ran 20+ campaigns, and relayed user feedback from 10+ product launches.",
  },
  {
    when: "2021 to 2022",
    title: "Volunteer",
    org: "Internet Freedom Foundation",
    desc: "Monitored online platforms for digital rights violations and took part in digital rights advocacy forums.",
  },
  {
    when: "2018 to 2021",
    title: "BA (Hons), Political Science",
    org: "Jamia Millia Islamia, New Delhi",
    desc: "8.07 CGPA.",
  },
];

export const practiceAreas = [
  { title: "Policy and briefing", text: "Position papers, briefing notes and explainers on online harms and Indian law." },
  { title: "Advocacy and coalitions", text: "Secretariat work for a 16-member coalition, and a national convening." },
  { title: "Communications", text: "Reports, newsletters, campaigns, social channels and press materials." },
  { title: "Survivor support and safety tools", text: "StopNCII casework, redressal guides and Meri Asmita." },
];

/*
  Companies and organisations for the "Worked with" strip.
  `icon` names a mark in components/BrandMark.tsx; entries without one are set as text.
  The first six come from the resume (TASI 2026 sponsor correspondence).
  Netflix was added on Saquib's instruction and is not in the resume.
*/
export const workedWith = [
  { name: "Google", icon: "google" },
  { name: "Meta", icon: "meta" },
  { name: "Microsoft", icon: "microsoft" },
  { name: "Snap", icon: "snapchat" },
  { name: "Netflix", icon: "netflix" },
  { name: "Booking.com", icon: "booking" },
  { name: "Teleperformance" },
  { name: "Samsung", icon: "samsung", wordmark: true },
] as const;

/* Organisations I have worked for or within. */
export const orgs = [
  "Centre for Social Research",
  "Alliance for Cyber Trust and Safety",
  "Trust and Safety India Festival",
  "StopNCII.org",
  "Internet Freedom Foundation",
  "Samsung India",
];

/*
  The "Currently" slot in the opening grid. Leave as null to show the latest
  article instead. To use it, fill in e.g.
  { kind: "Reading", title: "Book title", by: "Author" }
  kind can be Reading, Listening to, Watching or Learning.
*/
export const currently: { kind: string; title: string; by?: string; href?: string } | null = null;

export const skills = [
  { label: "Trust & safety", items: "Content governance, platform accountability, online harms, child online safety, DPDP Act, POCSO, IT Rules, policy briefing" },
  { label: "Communications", items: "Content strategy, copywriting, newsletters, social media, press materials, media monitoring, annual reports" },
  { label: "Research", items: "Qualitative and quantitative methods, field surveys, evidence synthesis, report writing" },
  { label: "Design", items: "Figma, Affinity Publisher, Canva, Photoshop, Premiere Pro, long-form report layout" },
  { label: "Build", items: "Next.js, TypeScript, PostgreSQL, React Native, Firebase" },
];

export const samples = [
  {
    title: "Social media content",
    text: "845+ posts: campaigns, news and event promotion.",
    image: "/gallery/16days-activism.png",
    href: "/gallery/social-media-content",
  },
  {
    title: "Design samples",
    text: "77 pieces: reports, speaker panels and posters.",
    image: "/gallery/annual-report.png",
    href: "/gallery/design-samples",
  },
  {
    title: "Impact and reports",
    text: "12 annual reports and impact assessments.",
    image: "/gallery/impact-reports-thumbnail.png",
    href: "/gallery/impact-reports",
  },
];
