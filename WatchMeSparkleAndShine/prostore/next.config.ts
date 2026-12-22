import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/legal-policies": ["./content/legal/**/*"],
    "/faq": ["./content/faq/faq.md"],
  },
  images: {
    // Serve source images directly so storefront photos don't depend on Vercel transformations.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.watchmesparkleandshine.com",
        pathname: "/products/**",
      },
      {
        protocol: "https",
        hostname: "utfs.io",
        pathname: "/f/**",
      },
      {
        protocol: "https",
        hostname: "**.ufs.sh",
        pathname: "/f/**",
      },
      {
        protocol: "https",
        hostname: "cf.cjdropshipping.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "oss-cf.cjdropshipping.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.aliyuncs.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
