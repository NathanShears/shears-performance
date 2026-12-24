import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/sport-psychology-andover-portsmouth",
        destination: "/sport-psychology-hampshire",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
