/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  skipProxyUrlNormalize: true,
  outputFileTracingExcludes: {
    '*': ['./data/**/*.xlsx', 'data/**/*.xlsx', './data/seo-audit-leads.xlsx', 'data/seo-audit-leads.xlsx'],
  },
  images: {
    qualities: [75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
    ],
  },
  async redirects() {
    return [
      // Short author URL redirects → full author profile pages (301 permanent)
      {
        source: '/kaushal',
        destination: '/authors/kaushal-b',
        permanent: true,
      },
      {
        source: '/kaushal-banginwar',
        destination: '/authors/kaushal-b',
        permanent: true,
      },
      {
        source: '/akshat',
        destination: '/authors/akshat-soni',
        permanent: true,
      },
      {
        source: '/akshat-soni',
        destination: '/authors/akshat-soni',
        permanent: true,
      },
      {
        source: '/indrajit',
        destination: '/authors/indrajit-kshirsagar',
        permanent: true,
      },
      {
        source: '/indrajit-kshirsagar',
        destination: '/authors/indrajit-kshirsagar',
        permanent: true,
      },
      // Canonical renamed author portrait (JPEG renamed from .png)
      {
        source: '/team/praveer.png',
        destination: '/team/praveer-tarudkar-nagpur.jpg',
        permanent: true,
      },
      // Legacy temporary routes → live destinations (permanent)
      {
        source: '/tempwork',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/test-logos',
        destination: '/',
        permanent: true,
      },
      // Legacy blog query parameter URLs → clean slug URLs
      {
        source: '/blogs',
        has: [{ type: 'query', key: 'post', value: '(?<post>.*)' }],
        destination: '/blogs/:post',
        permanent: true,
      },
      // Canonical duplicate client case study consolidation (keep richer pages)
      {
        source: '/meher',
        destination: '/clients/meher-infra',
        statusCode: 301,
      },
      {
        source: '/tulirestro',
        destination: '/clients/tuli',
        statusCode: 301,
      },
      {
        source: '/masato',
        destination: '/clients/masato',
        statusCode: 301,
      },
      {
        source: '/clients/solar-ark',
        destination: '/solarark',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    const cacheHeaders = [
      {
        key: 'Cache-Control',
        value: 'public, max-age=2592000, stale-while-revalidate=86400',
      },
    ];
    const mediaFolders = [
      'videos',
      'images',
      'service',
      'Casestudy',
      'brands',
      'clients',
      'Creators',
      'healthcare',
      'influencers pic',
      'influencers%20pic',
      'new logos',
      'new%20logos',
      'portfolio',
      'publications',
      'startups',
      'team',
    ];
    return [
      ...mediaFolders.map((folder) => ({
        source: `/${folder}/:path*`,
        headers: cacheHeaders,
      })),
      {
        source: '/:asset(jhol-momo\\.mp4|meher-ganga-2\\.mp4|oswal-jwellers\\.mp4|balaji-enterprise\\.mp4|luxury-greenacres\\.mp4|taubys\\.mp4)',
        headers: cacheHeaders,
      },
    ];
  },
}
module.exports = nextConfig

