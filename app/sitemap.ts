import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/data/shared'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/lab', '/lab/aggie', '/resume'].map((p) => ({
    url: `${SITE}${p}`,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.8
  }))
}
