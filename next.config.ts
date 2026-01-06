/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uploads.snapshophub.com",
      },
    ],
  },
};

export default nextConfig;
