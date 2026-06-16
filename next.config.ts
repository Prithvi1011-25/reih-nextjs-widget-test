import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /node_modules[/\\]reimaginehome-widget[/\\]dist[/\\].+\.js$/,
      use: path.join(process.cwd(), "loaders/reih-widget-dev-env-loader.cjs"),
    });
    return config;
  },
};

export default nextConfig;
