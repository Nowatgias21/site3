/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn-ru.bitrix24.ru'],
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/#home',
        permanent: true,
      },
      {
        source: '/career',
        destination: '/#career',
        permanent: true,
      },
      {
        source: '/recruiting',
        destination: '/#recruiting',
        permanent: true,
      },
      {
        source: '/contacts',
        destination: '/#contacts',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig