import { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // 🔧 Disable Turbopack
  experimental: {
    turbo: false as any,
  },

  webpack(config: any) {
    config.module.rules.push({
      test: /\.module\.css$/,
      use: ["style-loader", "css-loader"],
    });
    return config;
  },
};

export default nextConfig;
