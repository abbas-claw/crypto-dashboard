/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['assets.coingecko.com', 'cryptologos.cc'],
  },
}

module.exports = nextConfig
