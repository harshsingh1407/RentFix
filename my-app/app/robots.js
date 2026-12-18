export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/dashboard/",
        "/admin/",
      ],
    },

    sitemap: "https://rent-fix.vercel.app/sitemap.xml",
  };
}