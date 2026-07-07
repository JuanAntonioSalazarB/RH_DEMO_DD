import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: "./",
  },
  allowedDevOrigins: ["192.168.100.26", "localhost", "127.0.0.1"],
};

export default nextConfig;
