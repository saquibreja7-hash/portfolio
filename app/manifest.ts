import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saquib Jamil | Operations & Trust and Safety",
    short_name: "Saquib Jamil",
    description:
      "Portfolio of Saquib Jamil, an operations and trust and safety professional and product builder in New Delhi.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdf8f3",
    theme_color: "#f5c518",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
