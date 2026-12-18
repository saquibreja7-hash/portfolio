import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saquib Jamil | Trust & Safety Policy and Communications",
    short_name: "Saquib Jamil",
    description:
      "Portfolio of Saquib Jamil, working on trust and safety policy, advocacy and communications in New Delhi.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f5c518",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
