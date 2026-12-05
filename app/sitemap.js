// Generates /sitemap.xml at build time (works with output: 'export')
export const dynamic = 'force-static'

const SITE_URL = 'https://scalvini.in'

export default function sitemap() {
  const lastModified = new Date()

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/products`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
  ]
}