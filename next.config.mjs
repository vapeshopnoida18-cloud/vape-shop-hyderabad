/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  trailingSlash: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // reactCompiler disabled: Turbopack cannot spawn babel child processes in sandbox
  // reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "vapeshopshyderabad.com",
          },
        ],
        destination: "https://www.vapeshopshyderabad.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
