import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve right-sized AVIF/WebP variants for phones and laptops.
    formats: ["image/avif", "image/webp"],
    // The photo archive is static; cache optimized variants for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [360, 390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
