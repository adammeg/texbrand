import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TEXBRAND INTERNATIONAL",
    short_name: "TEXBRAND",
    description:
      "Entreprise tunisienne spécialisée dans la fabrication d'articles textiles — Mégrine, Ben Arous.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F2EC",
    theme_color: "#142B3A",
    lang: "fr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
