/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/analyze',
        destination: 'http://localhost:8000/api/analyze',
      },
      {
        source: '/api/branches',
        destination: 'http://localhost:8000/api/branches',
      },
    ];
  },
};

module.exports = nextConfig;
