/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // The output option enables `next export` without server‑side runtime.
  output: 'export',
  // Base path can be set at runtime depending on deployment; default empty.
  basePath: '',
};

module.exports = nextConfig;