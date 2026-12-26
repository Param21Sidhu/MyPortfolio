import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function crawlFiles(siteUrl = 'https://paramveersidhu.com') {
  return {
    name: 'portfolio-crawl-files',
    apply: 'build',
    generateBundle() {
      let robots = 'User-agent: *\nAllow: /\n'
      if (siteUrl) {
        const url = new URL(siteUrl)
        if (!['http:', 'https:'].includes(url.protocol) || url.href !== url.origin + '/') {
          this.error('VITE_SITE_URL must be the site root, such as https://example.com')
        }
        robots += 'Sitemap: ' + url.href + 'sitemap.xml\n'
        const entries = ['', 'summary.html'].map(path =>
          '  <url><loc>' + url.href + path + '</loc></url>'
        )
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...entries,
            '</urlset>',
          ].join('\n'),
        })
      } else {
        this.warn('Set VITE_SITE_URL to the public site root to generate sitemap.xml.')
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), crawlFiles(loadEnv(mode, process.cwd()).VITE_SITE_URL)],
}))
