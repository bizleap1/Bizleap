/** @type {import('next-sitemap').IConfig} */
const fs = require('fs');
const path = require('path');

function getExcludedDraftPaths() {
  const excluded = [
    '/reports/maharashtra-digital-marketing-report-2026',
    '/blogs/digital-marketing-cost-in-nagpur',
    '/blogs/local-seo-google-business-profile-nagpur',
    '/blogs/why-meta-ads-generate-poor-quality-leads',
    '/blogs/whatsapp-ads-vs-instant-forms-vs-landing-pages',
    '/blogs/digital-marketing-for-coaching-institutes',
    '/blogs/digital-marketing-for-salons',
  ];

  // Dynamically exclude any blog entry marked published: false or noindex: true
  try {
    const blogsRaw = fs.readFileSync(path.join(__dirname, 'data', 'blogsData.js'), 'utf8');
    const blocks = blogsRaw.split(/\n  \{\r?\n    id:/).slice(1);
    for (const block of blocks) {
      const idMatch = block.match(/^\s*"([^"]+)"/);
      if (!idMatch) continue;
      if (/published:\s*false|noindex:\s*true/.test(block)) {
        const draftPath = `/blogs/${idMatch[1]}`;
        if (!excluded.includes(draftPath)) excluded.push(draftPath);
      }
    }
  } catch {
    // Fallback cleanly to explicit list above
  }

  return excluded;
}

module.exports = {
  siteUrl: 'https://www.bizleap.in',
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: 'weekly',
  priority: 0.7,
  // Exclude: admin routes, API routes, temp/test routes, redirect-only routes, unpublished drafts with noindex, and non-approved author page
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
    ...getExcludedDraftPaths(),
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
