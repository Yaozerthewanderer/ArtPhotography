/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "didcrwrdawvdvjbvkayt.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/shooting_Art/**",
      },
    ],
  },
  // experimental: {
  //   ppr: "incremental",
  // },
};

export default nextConfig;

