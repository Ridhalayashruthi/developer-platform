import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "devtoolkit-hub.vercel.app" }],
        destination: "https://devworkkit.vercel.app/",
        permanent: true,
      },
      {
        source: "/:section(tools|interview|ai|about|contact|privacy-policy|terms|pdf-signer|coding-fixes|categories|cheatsheets)/:path*",
        has: [{ type: "host", value: "devtoolkit-hub.vercel.app" }],
        destination: "https://devworkkit.vercel.app/:section/:path*",
        permanent: true,
      },
      {
        source: "/roadmaps",
        has: [{ type: "host", value: "devtoolkit-hub.vercel.app" }],
        missing: [{ type: "query", key: "legacy-progress", value: "1" }],
        destination: "https://devworkkit.vercel.app/roadmaps",
        permanent: true,
      },
      {
        source: "/categories",
        destination: "/tools",
        permanent: true,
      },
      {
        source: "/categories/:path*",
        destination: "/tools",
        permanent: true,
      },
      {
        source: "/cheatsheets",
        destination: "/roadmaps",
        permanent: true,
      },
      {
        source: "/cheatsheets/:path*",
        destination: "/roadmaps",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
