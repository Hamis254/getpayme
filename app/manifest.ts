import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PayMe: stock and sales for shops in Kenya",
    short_name: "PayMe",
    description: "Stock, sales and M-Pesa for shops and small businesses in Kenya.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f4f0",
    theme_color: "#345b79",
    icons: [{ src: "/payme-icon.png", sizes: "1024x1024", type: "image/png" }],
  };
}
