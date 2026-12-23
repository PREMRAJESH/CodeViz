import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.VERCEL ? {} : { output: "standalone" }),
  allowedDevOrigins: [
    "*.run.app",
    "**.run.app",
    "localhost",
    "127.0.0.1",
    "aistudio.google.com",
    "*.google.com",
    "**.google.com",
  ],
  experimental: {
    // Next.js 16.5 enables reactDebugChannel by default in dev, which streams
    // RSC debug info over the /_next/hmr WebSocket. When WebSockets cannot
    // upgrade (e.g. sandboxed/proxied previews), initial hydration stalls
    // indefinitely waiting for debug chunks.
    reactDebugChannel: false,
  },
};

export default nextConfig;
