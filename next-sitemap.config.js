/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.bizleap.in',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: 'weekly',
  priority: 0.7,
  // Exclude: admin routes, API routes, temp/test routes, redirect-only routes, draft reports with TODOs, and non-approved author page
  exclude: [
    '/authors/aditya-sule',
    '/kaushal',
    '/akshat',
    '/test-logos',
    '/tempwork',
    '/meher',
    '/tulirestro',
    '/masato',
    '/clients/solar-ark',
    '/reports/maharashtra-digital-marketing-report-2026', // TODO: remove once dataset TODO placeholders in data/maharashtraReportData.js are filled
    '/blogs/digital-marketing-cost-in-nagpur', // TODO: remove once pricing TODO placeholders in data/blogsData.js are filled
    '/api/*',
    '/404',
    '/500',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Claude-SearchBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Applebot-Extended',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    additionalSitemaps: [],
  },
};
