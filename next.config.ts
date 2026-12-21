import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/project", destination: "/work", permanent: true },
      { source: "/notes", destination: "/blog", permanent: false },
      { source: "/list-100", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
