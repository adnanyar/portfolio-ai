/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,

  // Scoped to the account path rather than the whole host so the optimizer
  // cannot be pointed at other tenants' media.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        port: "",
        pathname: "/avonpbsnr/**",
        search: "",
      },
    ],
  },

  // The scroll sequence pulls 240 unhashed files out of /public; without this
  // every visit revalidates all of them.
  async headers() {
    return [
      {
        source: "/frames/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
