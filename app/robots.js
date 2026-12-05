// Generates /robots.txt at build time (works with output: 'export')
export const dynamic = 'force-static'

const SITE_URL = 'https://scalvini.in'

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}