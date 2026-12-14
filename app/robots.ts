import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/data/shared'

// Search engines and AI assistants are welcome: the site is meant to be found.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE
  }
}
