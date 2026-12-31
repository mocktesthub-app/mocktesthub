import type { MetadataRoute } from 'next';

import { SITE_URL } from './lib/siteUrl';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin',
        '/admin/*',
        '/api/*',
        '/profile',
        '/profile/*',
        '/locker',
        '/locker/*',
        '/exam/*',
        '/auth',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
