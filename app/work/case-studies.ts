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
    outputs: "Speaker workflows, sponsor correspondence, briefing notes, run-of-show, registration and check-in operations",
    proof: "Planned 600+ stakeholder national convening",
    context:
      "TASI 2026 is a national trust and safety convening planned for 14-15 October 2026 in New Delhi, bringing together 600+ stakeholders across technology companies, government, civil society and academia.",
    operationalChallenge:
      "Keep a large, mixed stakeholder network aligned while turning programming decisions into speaker communication, briefing material, event logistics, and reliable follow-through.",
    workflow: [
      "Planning calls, decision capture and sponsor-pipeline coordination",
      "Speaker briefs, correspondence and follow-up",
      "Briefing material, programme and run-of-show preparation",
      "Registration, ticketing and QR check-in platform operations",
      "Event documentation, post-event follow-up and closure",
    ],
    whatIDid: [
      "Coordinate speaker workflows, briefing notes and sponsor correspondence across a multi-tier pipeline that includes technology and platform companies.",
      "Built, shipped and run trustandsafetyindia.org, owning the platform from requirements and launch through production support. It covers registration, ticketing, badge QR check-in, speakers, programme, exhibition, press kit and an admin console.",
      "Translate complex issues including platform governance, child online safety, digital rights and gender-based digital harm into useful material for mixed stakeholder audiences.",
    ],
    proofPoints: [
      "Planned 600+ stakeholder convening on 14-15 October 2026 in New Delhi.",
      "Official TASI platform has received 10,000+ impressions.",
      "Multi-stakeholder audience across technology, government, civil society and academia.",
    ],
    outcome:
      "Building the operating system for TASI 2026: stakeholder coordination, programme delivery, and a production platform that carries the event journey from registration to on-site check-in.",
    tools: ["Stakeholder trackers", "Briefing notes", "Run-of-show", "Meeting documentation", "Partner updates"],
    relevantFor:
      "Programme operations, events, stakeholder coordination, trust and safety, public engagement, policy communications and product operations.",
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
    proof: "Secretariat operations across 16 member organisations",
    context:
      "ACTS (Alliance for Cyber Trust and Safety) is India's first multi-stakeholder cyber trust and safety coalition, co-founded by the Centre for Social Research and The Dialogue. Its 16 member organisations include CRY, Breakthrough, Feminism in India and Red Dot Foundation.",
    operationalChallenge:
      "Create enough structure for a distributed alliance to retain context, assign next steps, and keep collaboration moving across organisations with different priorities.",
    workflow: [
      "Agenda and meeting preparation",
      "Decision, note, and action capture",
      "Partner correspondence and follow-up",
      "Briefing and public-facing output coordination",
    ],
    whatIDid: [
      "Run meeting cadence and action tracking across a 16-member network with different institutional priorities.",
      "Write briefing documents and position papers for coalition use, alongside stakeholder correspondence and follow-up.",
      "Maintain the operating layer that turns discussions on online safety, platform governance and public policy into documented next steps.",
    ],
    proofPoints: [
      "Secretariat role across 16 member organisations.",
      "Co-founded by CSR and The Dialogue.",
      "Regular coordination across civil society, technology, policy and research stakeholders.",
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
    proof: "100+ digital-safety sessions reaching 2,000+ students aged 13-17",
    context: "GroSafe India is a child online safety pilot involving schools, NGOs, teachers, students, and implementation partners.",
    operationalChallenge:
      "Move schools from first contact to a safeguarding-aware session while coordinating proposals, stakeholder expectations, participant readiness, consent, assent, scheduling, and evaluation.",
    workflow: [
      "Priority-school list and outreach pipeline",
      "Proposals, principal deck and follow-up",
      "Bilingual consent materials and session scheduling",
      "Teacher-led delivery and post-session evaluation",
      "Documentation and reporting",
    ],
    whatIDid: [
      "Led school outreach across approximately 100 priority CBSE schools in Delhi NCR, including proposals, principal-facing material, follow-up and implementation tracking.",
      "Supported delivery of 100+ digital-safety sessions reaching 2,000+ students aged 13-17.",
      "Prepared bilingual consent materials and practical child-online-safety communication for school-facing audiences.",
    ],
    proofPoints: [
      "100+ digital-safety sessions reaching 2,000+ students aged 13-17.",
      "Outreach pipeline across approximately 100 priority CBSE schools in Delhi NCR.",
      "Teacher-led programme delivered with GroSafe, TU Dublin, ISPCC and Research Ireland.",
    ],
    outcome:
      "Created a repeatable outreach-to-delivery pathway for child online safety programming, from school identification through safeguarding-aware delivery and reporting.",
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
    outputs: "Open-source platform: URL-only intake, case documentation, takedown notices, FIR PDFs and escalation workflows",
    proof: "Selected for Cloudflare for Startups and awarded infrastructure credits",
    context:
      "NCII survivors in India often face a confusing and exhausting process when documenting incidents and preparing platform or legal takedown requests. Meri Asmita is a trauma-informed, open-source platform that helps survivors document a case, generate legally grounded takedown notices and escalate to the right platform grievance officer without ever fetching, storing or re-uploading intimate media.",
    operationalChallenge:
      "Turn a sensitive, fragmented reporting journey into a clear workflow without creating new privacy risks or storing intimate media.",
    workflow: [
      "URL-only incident intake that does not handle intimate media",
      "Structured case and evidence organisation",
      "Legal notice and FIR PDF generation",
      "Admin review and platform-grievance-officer escalation",
      "Bilingual, privacy-preserving deployment and iteration",
    ],
    whatIDid: [
      "Built a case workflow and audit trail around a database of platform grievance officers, rather than asking survivors to navigate fragmented reporting paths alone.",
      "Applied knowledge of gender-based digital harm, platform governance, survivor-centred communication, evidence documentation and privacy-sensitive design.",
      "Designed English and Hindi journeys informed by the DPDP Act and POCSO safety protocols.",
    ],
    proofPoints: [
      "Live, open-source platform at meriasmita.org.",
      "Survivor-centred, privacy-sensitive design for NCII documentation and takedown preparation.",
      "URL-only model never fetches, stores or re-uploads intimate media.",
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
      "Built real-time chat with photos, voice notes and an offline queue, plus video calls, shared memories, goals, streaks and a home-screen widget.",
      "Added PIN and biometric lock, and applied product and community-safety thinking to private social features and sensitive shared content.",
      "Monetised through Play Billing and RevenueCat subscriptions; current production version is v1.2.37.",
    ],
    proofPoints: [
      "Live consumer product available on Google Play.",
      "End-to-end ownership across product, design, engineering, testing, and release.",
      "Maintained in production at v1.2.37.",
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
    slug: "stop-ncii",
    title: "StopNCII Survivor Support",
    category: "Trust & Safety & Survivor-Support Operations",
    role: "Survivor-Support and Escalation Operations",
    audience: "People seeking removal of non-consensual intimate images in India",
    outputs: "Trauma-informed guidance, platform escalations, cybercrime.gov.in and StopNCII pathways",
    proof: "Survivor-facing support through CSR's NGO partnership",
    context:
      "Through CSR's NGO partnership with StopNCII.org, survivors seeking removal of non-consensual intimate images need clear, careful support across platform and public-reporting pathways.",
    operationalChallenge:
      "Provide actionable, trauma-informed guidance in a high-stakes context without overstating likely outcomes or asking people to share more sensitive material than is necessary.",
    workflow: [
      "Understand the survivor's reporting need",
      "Explain the relevant StopNCII and cybercrime.gov.in pathways",
      "Prepare clear, trauma-informed redressal guidance",
      "Escalate relevant cases to platforms",
      "Document the next step without exposing intimate media",
    ],
    whatIDid: [
      "Handled survivor-facing StopNCII.org cases under CSR's NGO partnership.",
      "Worked directly with people seeking removal of non-consensual intimate images and escalated relevant cases to platforms.",
      "Wrote trauma-informed redressal guides that explain the cybercrime.gov.in and StopNCII pathways in plain language.",
    ],
    proofPoints: [
      "Survivor-facing support and platform-escalation experience.",
      "Trauma-informed redressal guidance for Indian reporting pathways.",
      "No case volumes, resolution rates or survivor details are published.",
    ],
    outcome:
      "Made complex reporting routes more understandable and usable for people navigating a sensitive form of online harm.",
    tools: ["StopNCII.org", "cybercrime.gov.in", "Trauma-informed communication", "Platform escalation pathways"],
    relevantFor:
      "Trust and safety operations, survivor support, digital rights, online-harms response, platform accountability and user operations.",
    tags: ["NCII", "Survivor Support", "Escalations"],
    image: "/gallery/awareness-post.png",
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
    ],
    proofPoints: [
      "Grew CSR LinkedIn from 7,000 to 17,500, a 150% increase.",
      "Produced Annual Reports 2024 and 2025 through publication, including graphic design and layout.",
      "Quarterly Mailchimp newsletters, WordPress publishing and weekly media-monitoring summaries.",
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
      "Moderate the Samsung Members community for guideline compliance and user safety.",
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
