import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    const revision = process.env.VERCEL_GIT_COMMIT_SHA;
    const deployment = process.env.VERCEL_URL;
    if (!revision || !/^[a-f0-9]{40}$/.test(revision) ||
        !deployment || !/^[a-z0-9-]+\.vercel\.app$/.test(deployment)) {
      return [];
    }
    return [{
      source: "/projects",
      headers: [
        { key: "x-app-revision", value: revision },
        { key: "x-app-deployment", value: deployment },
      ],
    }];
  },
  images: {
    qualities: [75, 95],
  },
};

export default nextConfig;
