import fs from 'fs';
import path from 'path';

const siteUrl = 'https://karatasalcipan.com';
const distDir = './dist';

const pages = [
  { url: '', changefreq: 'weekly', priority: 1.0 },
  { url: '#hizmetler', changefreq: 'monthly', priority: 0.8 },
  { url: '#projeler', changefreq: 'weekly', priority: 0.8 },
  { url: '#hakkimizda', changefreq: 'monthly', priority: 0.7 },
  { url: '#iletisim', changefreq: 'monthly', priority: 0.9 },
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map(page => `  <url>
    <loc>${siteUrl}/${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <xhtml:link rel="alternate" hreflang="tr" href="${siteUrl}/${page.url}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/${page.url}" />
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
  console.log('✅ sitemap.xml generated');
  
  // Generate sitemap index
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${siteUrl}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;
  
  fs.writeFileSync(path.join(distDir, 'sitemap-index.xml'), sitemapIndex);
  console.log('✅ sitemap-index.xml generated');
}

generateSitemap();