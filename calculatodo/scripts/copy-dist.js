const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const defaultUrl = 'https://calculatodo.pages.dev';
const siteUrl = (process.env.SITE_URL || defaultUrl).replace(/\/$/, '');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const item of ['index.html','privacidad.html','contacto.html','404.html','robots.txt','sitemap.xml','manifest.webmanifest','_headers','assets','herramientas','en']) {
  fs.cpSync(path.join(root,item), path.join(dist,item), { recursive: true });
}
if (siteUrl !== defaultUrl) {
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.isFile() && /\.html$|\.xml$|\.txt$/.test(entry.name)) {
        const content = fs.readFileSync(file, 'utf8').replaceAll(defaultUrl, siteUrl);
        fs.writeFileSync(file, content);
      }
    }
  };
  walk(dist);
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
}
console.log(`Static site copied to ${dist} (canonical base: ${siteUrl})`);
