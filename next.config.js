/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    // Liar's Market Table demo: a static build in public/liarsmarket
    return [{ source: "/liarsmarket", destination: "/liarsmarket/index.html" }];
  },
};
module.exports = nextConfig;