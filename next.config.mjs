/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // reactCompiler disabled: Turbopack cannot spawn babel child processes in sandbox
  // reactCompiler: true,
};

export default nextConfig;
