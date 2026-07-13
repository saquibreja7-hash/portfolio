export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  role: string;
  audience: string;
  outputs: string;
  proof: string;
  context: string;
  operationalChallenge: string;
  workflow: string[];
  whatIDid: string[];
  outcome: string;
  tools: string[];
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
    category: "Programme & Event Operations",
    role: "Programme Operations and Stakeholder Coordination",
    audience: "Civil society, technology companies, policy stakeholders, researchers, public sector",
    outputs: "Speaker workflows, planning calls, partner follow-up, briefing notes, run-of-show, documentation",
    proof: "500+ stakeholder convening",
    context:
      "TASI 2026 is a national trust and safety convening expected to bring together 500+ stakeholders across civil society, technology, policy, research, and public-sector communities.",
    operationalChallenge:
      "Keep a large, mixed stakeholder network aligned while turning programming decisions into speaker communication, briefing material, event logistics, and reliable follow-through.",
    workflow: [
      "Planning calls and decision capture",
      "Speaker and partner correspondence",
      "Briefing material and run-of-show preparation",
      "Roundtable logistics and event documentation",
      "Post-event follow-up and closure",
    ],
    whatIDid: [
      "Supported speaker coordination, planning calls, stakeholder correspondence, outreach material, roundtable logistics, run-of-show preparation, documentation, and post-event follow-up.",
      "Drafted and supported newsletters, web copy, stakeholder updates, briefing notes, meeting notes, and event documentation.",
      "Helped translate complex issues such as platform governance, child online safety, digital rights, and gender-based digital harm into communication for mixed audiences.",
    ],
    proofPoints: [
      "500+ stakeholder convening.",
      "Multi-stakeholder audience across civil society, technology, policy, research, and public-sector communities.",
    ],
    outcome:
      "Built continuity from TASI 2025 into the 2026 edition by carrying forward stakeholder relationships, programme knowledge, and repeatable coordination workflows.",
    tools: ["Stakeholder trackers", "Briefing notes", "Run-of-show", "Meeting documentation", "Partner updates"],
    relevantFor:
      "Events, media and editorial coordination, public engagement, stakeholder communications, programme support, policy communications.",
    tags: ["TASI", "Events", "Stakeholder Comms"],
    image: "/gallery/tasi-cover.png",
    link: "https://trustandsafetyindia.org/",
  },
  {
    slug: "acts-secretariat",
    title: "ACTS Secretariat",
    category: "Coalition & Secretariat Operations",
    role: "Secretariat Operations",
    audience: "Civil society, technology, policy, research, and international stakeholders",
    outputs: "Meeting cadence, action tracking, partner communication, briefing materials, coalition documentation",
    proof: "Secretariat for a multi-stakeholder trust and safety alliance",
    context:
      "ACTS (Alliance for Cyber Trust and Safety, India) is a multi-stakeholder alliance focused on trust and safety in India, bringing together civil society, technology, policy, research, and international stakeholders.",
    operationalChallenge:
      "Create enough structure for a distributed alliance to retain context, assign next steps, and keep collaboration moving across organisations with different priorities.",
    workflow: [
      "Agenda and meeting preparation",
      "Decision, note, and action capture",
      "Partner correspondence and follow-up",
      "Briefing and public-facing output coordination",
    ],
    whatIDid: [
      "Coordinated stakeholder communication, meeting outputs, partner follow-up, briefing materials, and public-facing updates.",
      "Helped keep a distributed stakeholder network aligned through notes, follow-ups, and structured communication.",
      "Supported communication around online safety, digital rights, platform governance, and public policy.",
    ],
    proofPoints: [
      "Secretariat role for a multi-stakeholder trust and safety alliance.",
      "Regular coordination across civil society, technology, policy, and research stakeholders.",
    ],
    outcome:
      "Maintained the coordination layer that turns alliance discussions into documented actions, partner follow-through, and usable coalition outputs.",
    tools: ["Meeting agendas", "Action trackers", "Partner briefs", "Stakeholder correspondence", "Coalition updates"],
    relevantFor:
      "Policy roles, diplomatic roles, media relations operations, stakeholder engagement, communications coordination, public affairs.",
    tags: ["ACTS", "Policy", "Coordination"],
    image: "/gallery/acts-secretariat-cover.png",
  },
  {
    slug: "grosafe-india",
    title: "GroSafe India",
    category: "Programme Implementation & Outreach Operations",
    role: "School and Partner Operations Lead",
    audience: "Schools, partners, and community-facing stakeholders",
    outputs: "School pipeline, proposals, follow-up, consent and assent, scheduling, evaluation, documentation",
    proof: "60-minute teacher-led programme for learners aged 13-17 across four regions",
    context: "GroSafe India is a child online safety pilot involving schools, NGOs, teachers, students, and implementation partners.",
    operationalChallenge:
      "Move schools from first contact to a safeguarding-aware session while coordinating proposals, stakeholder expectations, participant readiness, consent, assent, scheduling, and evaluation.",
    workflow: [
      "School and partner list",
      "Outreach and follow-up",
      "Proposal and participation confirmation",
      "Consent, assent, and session scheduling",
      "Teacher-led delivery and post-session evaluation",
      "Documentation and reporting",
    ],
    whatIDid: [
      "Managed school communication, proposals, partner follow-up, session planning, participant coordination, and documentation.",
      "Prepared outreach material and communication support for schools and stakeholders.",
      "Helped communicate child online safety in a way that was practical for school-facing audiences.",
    ],
    proofPoints: [
      "60-minute teacher-led, browser-based session design.",
      "Safeguarding-aware delivery for learners aged 13-17.",
      "Implementation activity across Delhi NCR, Rajasthan, Uttar Pradesh, and Uttarakhand.",
    ],
    outcome:
      "Created a repeatable outreach-to-delivery pathway for child online safety programming while supporting wider digital-safety delivery across 100+ sessions reaching 1,000+ students.",
    tools: ["School pipeline", "Outreach templates", "Microsoft Forms", "Consent and assent workflow", "Evaluation tracking"],
    relevantFor:
      "Education, child safety, social impact communications, stakeholder outreach, programme coordination, public engagement.",
    tags: ["Child Safety", "Outreach", "Schools"],
    image: "/gallery/grosafe-cover.png",
  },
  {
    slug: "meri-asmita",
    title: "Meri Asmita",
    category: "Product & Safety Operations",
    role: "Founder and Product Builder",
    audience: "NCII survivors, digital rights and trust & safety communities",
    outputs: "Open-source platform: incident documentation, evidence organisation, legal takedown notices",
    proof: "Selected for Cloudflare for Startups and awarded infrastructure credits",
    context:
      "NCII survivors in India often face a confusing and exhausting process when documenting incidents, organising evidence, and preparing platform or legal takedown requests. Meri Asmita is a trauma-informed, open-source platform that helps survivors document incidents, organise evidence, generate structured legal takedown notices, and prepare clearer platform removal requests.",
    operationalChallenge:
      "Turn a sensitive, fragmented reporting journey into a clear workflow without creating new privacy risks or storing intimate media.",
    workflow: [
      "URL-only incident intake",
      "Structured evidence organisation",
      "Legal notice generation",
      "Platform removal request preparation",
      "Privacy-preserving deployment and iteration",
    ],
    whatIDid: [
      "Identified a real user problem and built a practical digital tool around it.",
      "Applied understanding of gender-based digital harm, platform governance, survivor-centred communication, evidence documentation, and privacy-sensitive design.",
      "Combined communications, product thinking, and public-interest technology in one project.",
    ],
    proofPoints: [
      "Live, open-source platform at meriasmita.org.",
      "Survivor-centred, privacy-sensitive design for NCII documentation and takedown preparation.",
      "Selected for Cloudflare for Startups with infrastructure credits supporting secure, scalable development and deployment.",
    ],
    outcome:
      "Shipped a practical public-interest technology product that converts policy, safety, and survivor needs into an actionable reporting workflow.",
    tools: ["Next.js", "PostgreSQL", "Prisma", "Cloudflare", "Privacy-sensitive workflow design"],
    relevantFor:
      "Gender, digital rights, trust and safety, public-interest technology, product communication, social impact, survivor support.",
    tags: ["Next.js", "Survivor Safety", "Open Source"],
    image: "/gallery/meri-asmita-cover.png",
    link: "https://meriasmita.org",
  },
  {
    slug: "lets-love",
    title: "Let's Love",
    category: "Consumer Product Operations",
    role: "Founder and Developer",
    audience: "Couples using a private shared digital space",
    outputs: "Product definition, feature prioritisation, user flows, development, testing, release, iteration",
    proof: "Live consumer app launched on Google Play",
    context:
      "Let's Love is a private mobile app that gives couples one shared space for communication, memories, goals, and relationship rituals.",
    operationalChallenge:
      "Take a broad consumer-product idea from concept to a reliable live release while balancing feature scope, privacy, real-time communication, and a clear everyday experience.",
    workflow: [
      "User problem and feature definition",
      "Prioritised product roadmap",
      "User-flow and interface design",
      "Development and integration",
      "Testing, Play Store release, and iteration",
    ],
    whatIDid: [
      "Owned the product end to end, from feature definition and user flows through development, testing, deployment, and release.",
      "Built real-time chat, voice notes, video calls, shared memories, goals, anniversary reminders, and a home-screen widget.",
      "Applied product and community-safety thinking to private social features and sensitive shared content.",
    ],
    proofPoints: [
      "Live consumer product available on Google Play.",
      "End-to-end ownership across product, design, engineering, testing, and release.",
    ],
    outcome:
      "Successfully moved a consumer app from idea to a public production release and established the operating discipline needed to maintain and improve it.",
    tools: ["React Native", "Expo", "Firebase", "Play Store", "Product roadmapping"],
    relevantFor:
      "Product operations, consumer technology, founder's office, community products, implementation, and early-stage startup roles.",
    tags: ["React Native", "Consumer Product", "Google Play"],
    image: "/gallery/letslove-cover.jpg",
    link: "https://letslove.jamsaq.in",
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
    operationalChallenge:
      "Maintain a dependable reporting and publishing rhythm across several programmes, audiences, and channels while preserving accuracy on sensitive subjects.",
    workflow: [
      "Media and programme monitoring",
      "Weekly coverage and performance reporting",
      "Content and newsletter production",
      "Stakeholder distribution and follow-up",
      "Insight feedback into programme planning",
    ],
    whatIDid: [
      "Wrote and edited campaign copy, website content, newsletters, social media posts, press materials, organisational announcements, and digital outreach material.",
      "Produced media monitoring updates, weekly coverage summaries, and channel-performance reports.",
      "Managed newsletter communication through Mailchimp and monitored engagement across email, social media, and website channels.",
      "Coordinated with media, technology partners, civil society stakeholders, schools, and internal teams to promote advocacy messages, research outputs, programme updates, and events.",
      "Supported survivor-facing StopNCII work by translating sensitive needs into clearer, trauma-informed information and support pathways.",
    ],
    proofPoints: [
      "Weekly media monitoring summaries and channel-performance reports.",
      "Multi-channel communication across email, social media, and web.",
    ],
    outcome:
      "Created recurring information flows that helped internal teams and external audiences understand programme activity, media coverage, and follow-up priorities.",
    tools: ["Mailchimp", "Media monitoring", "Channel reports", "Editorial workflows", "Stakeholder updates"],
    relevantFor:
      "Communications officer, media and editorial coordinator, social media officer, public engagement, newsletter and web content roles.",
    tags: ["Newsletters", "Media Monitoring", "Mailchimp"],
    image: "/gallery/csr-communications-cover.png",
  },
  {
    slug: "samsung-members",
    title: "Samsung Members Campaigns",
    category: "Community Operations & Product Feedback",
    role: "Community Brand Ambassador",
    audience: "Samsung Members community, product and platform teams",
    outputs: "Digital campaigns, event representation, user feedback loops, social content",
    proof: "20+ digital campaigns, 10+ product launch events",
    context:
      "A voluntary community role supporting product launches and engagement across the Samsung Members ecosystem.",
    operationalChallenge:
      "Support product launches and healthy community participation while turning recurring user feedback into useful signals for platform and product teams.",
    workflow: [
      "Observe community questions and recurring needs",
      "Support launch communication and education",
      "Moderate guideline-aligned participation",
      "Synthesize and relay user feedback",
    ],
    whatIDid: [
      "Managed 20+ digital campaigns for product launches and community engagement.",
      "Represented community interests at 10+ product launch events.",
      "Shared user feedback with platform and product teams.",
      "Supported event-based engagement and social content.",
    ],
    proofPoints: ["20+ digital campaigns.", "10+ product launch events."],
    outcome:
      "Connected community experience with launch execution and product feedback across a multi-year ambassador relationship.",
    tools: ["Community moderation", "Campaign planning", "Product feedback loops", "Launch events"],
    relevantFor:
      "Social media, community engagement, brand campaigns, product storytelling, audience engagement.",
    tags: ["Community", "Campaigns", "Brand"],
    image: "/gallery/samsung-members-cover.png",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}
