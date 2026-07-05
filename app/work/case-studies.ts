export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  role: string;
  audience: string;
  outputs: string;
  proof: string;
  context: string;
  whatIDid: string[];
  proofPoints: string[];
  relevantFor: string;
  tags: string[];
  image: string;
  link?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tasi-2026",
    title: "Trust and Safety India Festival 2026",
    category: "Event & Policy Communications",
    role: "Communications and coordination support",
    audience: "Civil society, technology companies, policy stakeholders, researchers, public sector",
    outputs: "Speaker outreach, stakeholder updates, briefing notes, content support, run-of-show, documentation",
    proof: "500+ stakeholder convening",
    context:
      "TASI 2026 is a national trust and safety convening expected to bring together 500+ stakeholders across civil society, technology, policy, research, and public-sector communities.",
    whatIDid: [
      "Supported speaker coordination, planning calls, stakeholder correspondence, outreach material, roundtable logistics, run-of-show preparation, documentation, and post-event follow-up.",
      "Drafted and supported newsletters, web copy, stakeholder updates, briefing notes, meeting notes, and event documentation.",
      "Helped translate complex issues such as platform governance, child online safety, digital rights, and gender-based digital harm into communication for mixed audiences.",
    ],
    proofPoints: [
      "500+ stakeholder convening.",
      "Multi-stakeholder audience across civil society, technology, policy, research, and public-sector communities.",
    ],
    relevantFor:
      "Events, media and editorial coordination, public engagement, stakeholder communications, programme support, policy communications.",
    tags: ["TASI", "Events", "Stakeholder Comms"],
    image: "/gallery/tasi-cover.png",
    link: "https://trustandsafetyindia.org/",
  },
  {
    slug: "acts-secretariat",
    title: "ACTS Secretariat",
    category: "Stakeholder Coordination",
    role: "Secretariat and communications support",
    audience: "Civil society, technology, policy, research, and international stakeholders",
    outputs: "Stakeholder communication, meeting outputs, briefing materials, public-facing updates",
    proof: "Secretariat for a multi-stakeholder trust and safety alliance",
    context:
      "ACTS (Alliance for Cyber Trust and Safety, India) is a multi-stakeholder alliance focused on trust and safety in India, bringing together civil society, technology, policy, research, and international stakeholders.",
    whatIDid: [
      "Coordinated stakeholder communication, meeting outputs, partner follow-up, briefing materials, and public-facing updates.",
      "Helped keep a distributed stakeholder network aligned through notes, follow-ups, and structured communication.",
      "Supported communication around online safety, digital rights, platform governance, and public policy.",
    ],
    proofPoints: [
      "Secretariat role for a multi-stakeholder trust and safety alliance.",
      "Regular coordination across civil society, technology, policy, and research stakeholders.",
    ],
    relevantFor:
      "Policy roles, diplomatic roles, media relations operations, stakeholder engagement, communications coordination, public affairs.",
    tags: ["ACTS", "Policy", "Coordination"],
    image: "/gallery/acts-secretariat-cover.png",
  },
  {
    slug: "grosafe-india",
    title: "GroSafe India",
    category: "Child Online Safety Outreach",
    role: "Outreach and communications lead",
    audience: "Schools, partners, and community-facing stakeholders",
    outputs: "School communication, proposals, session planning, outreach material, documentation",
    proof: "Direct school and partner outreach on child online safety",
    context: "GroSafe India is a child online safety pilot involving schools and partners.",
    whatIDid: [
      "Managed school communication, proposals, partner follow-up, session planning, participant coordination, and documentation.",
      "Prepared outreach material and communication support for schools and stakeholders.",
      "Helped communicate child online safety in a way that was practical for school-facing audiences.",
    ],
    proofPoints: [
      "Direct school and partner outreach.",
      "Child online safety communication with community-facing stakeholders.",
    ],
    relevantFor:
      "Education, child safety, social impact communications, stakeholder outreach, programme coordination, public engagement.",
    tags: ["Child Safety", "Outreach", "Schools"],
    image: "/gallery/grosafe-cover.png",
  },
  {
    slug: "meri-asmita",
    title: "Meri Asmita",
    category: "Digital Safety Product",
    role: "Founder and developer",
    audience: "NCII survivors, digital rights and trust & safety communities",
    outputs: "Open-source platform: incident documentation, evidence organisation, legal takedown notices",
    proof: "Live, open-source survivor support tool",
    context:
      "NCII survivors in India often face a confusing and exhausting process when documenting incidents, organising evidence, and preparing platform or legal takedown requests. Meri Asmita is a trauma-informed, open-source platform that helps survivors document incidents, organise evidence, generate structured legal takedown notices, and prepare clearer platform removal requests.",
    whatIDid: [
      "Identified a real user problem and built a practical digital tool around it.",
      "Applied understanding of gender-based digital harm, platform governance, survivor-centred communication, evidence documentation, and privacy-sensitive design.",
      "Combined communications, product thinking, and public-interest technology in one project.",
    ],
    proofPoints: [
      "Live, open-source platform at meriasmita.org.",
      "Survivor-centred, privacy-sensitive design for NCII documentation and takedown preparation.",
    ],
    relevantFor:
      "Gender, digital rights, trust and safety, public-interest technology, product communication, social impact, survivor support.",
    tags: ["Next.js", "Survivor Safety", "Open Source"],
    image: "/gallery/meri-asmita-cover.png",
    link: "https://meriasmita.org",
  },
  {
    slug: "csr-communications",
    title: "CSR Communications & Media Monitoring",
    category: "Organisational Communications",
    role: "Communications Associate",
    audience: "Media, technology partners, civil society, schools, internal teams",
    outputs: "Campaign copy, newsletters, social posts, press materials, media monitoring, coverage summaries",
    proof: "Ongoing media monitoring and multi-channel communications at CSR",
    context:
      "The Centre for Social Research's communications work covers gender, digital rights, online safety, digital inclusion, and social justice.",
    whatIDid: [
      "Wrote and edited campaign copy, website content, newsletters, social media posts, press materials, organisational announcements, and digital outreach material.",
      "Produced media monitoring updates, weekly coverage summaries, and channel-performance reports.",
      "Managed newsletter communication through Mailchimp and monitored engagement across email, social media, and website channels.",
      "Coordinated with media, technology partners, civil society stakeholders, schools, and internal teams to promote advocacy messages, research outputs, programme updates, and events.",
    ],
    proofPoints: [
      "Weekly media monitoring summaries and channel-performance reports.",
      "Multi-channel communication across email, social media, and web.",
    ],
    relevantFor:
      "Communications officer, media and editorial coordinator, social media officer, public engagement, newsletter and web content roles.",
    tags: ["Newsletters", "Media Monitoring", "Mailchimp"],
    image: "/gallery/csr-communications-cover.png",
  },
  {
    slug: "samsung-members",
    title: "Samsung Members Campaigns",
    category: "Community & Brand Campaigns",
    role: "Community brand ambassador",
    audience: "Samsung Members community, product and platform teams",
    outputs: "Digital campaigns, event representation, user feedback loops, social content",
    proof: "20+ digital campaigns, 10+ product launch events",
    context:
      "A voluntary community role supporting product launches and engagement across the Samsung Members ecosystem.",
    whatIDid: [
      "Managed 20+ digital campaigns for product launches and community engagement.",
      "Represented community interests at 10+ product launch events.",
      "Shared user feedback with platform and product teams.",
      "Supported event-based engagement and social content.",
    ],
    proofPoints: ["20+ digital campaigns.", "10+ product launch events."],
    relevantFor:
      "Social media, community engagement, brand campaigns, product storytelling, audience engagement.",
    tags: ["Community", "Campaigns", "Brand"],
    image: "/gallery/samsung-members-cover.png",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}
