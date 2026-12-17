import { articles } from "./blog/articles";
import { caseStudies } from "./work/case-studies";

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

export const contact = {
  email: "iamsaquib.work@gmail.com",
  phone: "+91 7011925439",
  linkedin: "https://linkedin.com/in/saquibjamil",
  resume: "/Saquib_Jamil_Operations_Resume.pdf",
  location: "New Delhi, India",
};

/*
  Counts drawn as tally marks on the homepage. `marks` is the number of pen
  strokes drawn, so it must be the real floor of the figure shown in `label`.
*/
export const counts = [
  {
    marks: 16,
    label: "16",
    text: "member organisations in the ACTS coalition, whose secretariat I run.",
    href: "/work/acts-secretariat",
  },
  {
    marks: 20,
    label: "20+",
    text: "campaigns run with the Samsung Members community.",
    href: "/work/samsung-members",
  },
  {
    marks: 33,
    label: "33",
    text: "villages in Alwar, Rajasthan, covered in field research.",
  },
  {
    marks: 100,
    label: "100+",
    text: "digital-safety sessions in schools and NGOs with GroSafe India.",
    href: "/work/grosafe-india",
  },
  {
    marks: 600,
    label: "600+",
    text: "stakeholders: the planned size of TASI 2026, the national trust and safety convening I coordinate.",
    href: "/work/tasi-2026",
  },
  {
    marks: 2000,
    label: "2,000+",
    text: "students aged 13 to 17 reached through those GroSafe sessions.",
    href: "/work/grosafe-india",
  },
];

/* Timeline chapters. Each slug must exist in work/case-studies.ts. */
export const workGroups = [
  { title: "Trust & Safety", slugs: ["tasi-2026", "acts-secretariat", "grosafe-india", "stop-ncii"] },
  { title: "Products I built", slugs: ["meri-asmita", "lets-love"] },
  { title: "Comms & Community", slugs: ["csr-communications", "samsung-members"] },
];

/* Work and study in one list, newest start date first. */
export const record = [
  {
    when: "2025 to now",
    title: "Project Coordinator, Trust & Safety",
    org: "Centre for Social Research",
    desc: "Coordinate TASI 2026, run action tracking for the 16-member ACTS coalition, support survivor-facing StopNCII escalations, and build the official TASI platform from requirements through production support.",
  },
  {
    when: "2024 to 2025",
    title: "Communication Associate",
    org: "Centre for Social Research",
    desc: "Delivered TASI 2025 communications, grew CSR LinkedIn from 7,000 to 17,500, produced annual reports and newsletters, and maintained WordPress publishing and media-monitoring rhythms.",
  },
  {
    when: "2023",
    title: "Research Intern",
    org: "Centre for Social Research",
    desc: "Conducted field research across 33 villages in Alwar, Rajasthan, including data collection, cleaning and analysis for 350+ respondents.",
  },
  {
    when: "2022 to 2024",
    title: "MA in Development Studies",
    org: "Dr. B R Ambedkar University, Delhi",
    desc: "7.34 CGPA.",
  },
  {
    when: "2022 to now",
    title: "Community Brand Ambassador",
    org: "Samsung India",
    desc: "Moderate the Samsung Members community for guideline compliance and user safety, run 20+ campaigns, and relay feedback from 10+ product launches to platform and product teams.",
  },
  {
    when: "2018 to 2021",
    title: "BA (Hons) Political Science",
    org: "Jamia Millia Islamia, New Delhi",
    desc: "8.07 CGPA.",
  },
];

export const practiceAreas = [
  { emoji: "🗂️", title: "Programme Delivery", text: "Scopes, logistics, run-of-show and closure." },
  { emoji: "🤝", title: "Stakeholder Operations", text: "Briefings, meeting cadence and follow-through." },
  { emoji: "🛡️", title: "Trust & Safety", text: "Safeguarding, moderation and escalation." },
  { emoji: "🛠️", title: "Product & Process", text: "Workflows, tools and live products." },
];

export const orgs = [
  { mark: "CSR", name: "Centre for Social Research", note: "Project Coordinator" },
  { mark: "Samsung", name: "Samsung India", note: "Community Brand Ambassador" },
  { mark: "TASI", name: "Trust & Safety India Festival", note: "Programme operations" },
  { mark: "ACTS", name: "Alliance for Cyber Trust & Safety", note: "Secretariat operations" },
  { mark: "StopNCII", name: "StopNCII.org", note: "Survivor support via CSR" },
  { mark: "Cloudflare", name: "Cloudflare for Startups", note: "Meri Asmita selected" },
];

export const skills = [
  { label: "Tech", items: "React Native, Next.js, Firebase, PostgreSQL, Supabase, Kotlin" },
  { label: "Tools", items: "Figma, Canva, Affinity, Premiere Pro, Power BI, MS Excel" },
  { label: "Comms", items: "Content strategy, copywriting, newsletters, social media" },
  { label: "Research", items: "Qualitative and quantitative, field research, data analysis" },
  { label: "Domain", items: "Online safety, trust and safety, digital rights, gender justice" },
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
