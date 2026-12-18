/*
  Small facts that client components need. Kept apart from site-data.ts so the
  browser bundle does not pull in every article and case study.
*/

export const contact = {
  email: "iamsaquib.work@gmail.com",
  phone: "+91 7011925439",
  linkedin: "https://linkedin.com/in/saquibjamil",
  resume: "/Saquib_Jamil_Operations_Resume.pdf",
  location: "New Delhi, India",
};

/*
  The photo stack in the opening grid. Showing design samples for now.
  To switch to travel photos, put the files in public/travel/ and list them here.
*/
export const stack = {
  label: "Design samples",
  hint: "Tap to flip.",
  more: { text: "All 950+", href: "/#samples" },
  photos: [
    { src: "/gallery/16days-activism.png", alt: "16 Days of Activism campaign post" },
    { src: "/gallery/annual-report.png", alt: "Annual report cover" },
    { src: "/gallery/csr-news.png", alt: "CSR news post" },
    { src: "/gallery/gender-philosophy.png", alt: "Gender philosophy poster" },
    { src: "/gallery/awareness-post.png", alt: "Awareness campaign post" },
  ],
};
