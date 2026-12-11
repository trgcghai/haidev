import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/vi/:path*", destination: "/:path*", permanent: true },
    ];
  },
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  transpilePackages: ["next-mdx-remote"],
  images: {
    localPatterns: [
      {
        pathname: "/**/*",
      },
      {
        pathname: "/*",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.chanhdai.com",
        pathname: "/**/*",
      },
    ],
    qualities: [75, 100],
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  extension: /\.(md|mdx)$/,
});

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
