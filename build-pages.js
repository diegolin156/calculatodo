/* Generates static Spanish and English calculator pages, metadata and sitemap. */
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
global.window = {};
require(path.join(root, 'assets/tools-data.js'));
const tools = global.window.CALCULATODO_TOOLS;
const siteUrl = (process.env.SITE_URL || 'https://calculatodo.pages.dev').replace(/\/$/, '');
const esDir = path.join(root, 'herramientas');
const enDir = path.join(root, 'en', 'tools');
fs.mkdirSync(esDir, { recursive: true });
fs.mkdirSync(enDir, { recursive: true });
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const categories = { es: { math:'Matemática',finance:'Finanzas',daily:'Vida diaria',study:'Estudio' }, en: { math:'Math',finance:'Finance',daily:'Everyday',study:'Study' } };
const common = {
  es: { home:'Inicio', tools:'Herramientas', about:'Acerca de', privacy:'Privacidad', contact:'Contacto', back:'Todas las herramientas', label:'HERRAMIENTA GRATUITA', intro:'Descripción', related:'También puede interesarte', how:'Cómo funciona', formula:'Fórmula', example:'Ejemplo', faq:'Preguntas frecuentes', caution:'Los resultados se basan exclusivamente en los datos ingresados. Verificá los supuestos y la normativa aplicable antes de tomar decisiones importantes.' },
  en: { home:'Home', tools:'Tools', about:'About', privacy:'Privacy', contact:'Contact', back:'All tools', label:'FREE TOOL', intro:'Overview', related:'You may also like', how:'How it works', formula:'Formula', example:'Example', faq:'Frequently asked questions', caution:'Results are based only on the values entered. Check assumptions and applicable rules before making important decisions.' }
};
function toolPage(tool, lang) {
  const c = tool[lang], other = lang === 'es' ? 'en' : 'es';
  const esUrl = `${siteUrl}/herramientas/${tool.id}.html`;
  const enUrl = `${siteUrl}/en/tools/${tool.id}.html`;
  const ownUrl = lang === 'es' ? esUrl : enUrl;
  const home = lang === 'es' ? '/' : '/en/';
  const otherPath = lang === 'es' ? `/en/tools/${tool.id}.html` : `/herramientas/${tool.id}.html`;
  const nav = common[lang];
  const title = `${c.title} | CalculaTodo`;
  const related = tools.filter(item => item.id !== tool.id && item.category === tool.category).slice(0, 3);
  const relatedHtml = related.map(item => `<a href="${lang === 'es' ? `/herramientas/${item.id}.html` : `/en/tools/${item.id}.html`}">${esc(item[lang].title)}</a>`).join('');
  const faqHtml = c.faq.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n');
  const faqJson = JSON.stringify({ '@context':'https://schema.org','@type':'FAQPage','mainEntity':c.faq.map(([q,a])=>({'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}})) });
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(c.description)}"><meta name="theme-color" content="#f6f8fc"><meta name="robots" content="index,follow">
<link rel="canonical" href="${ownUrl}"><link rel="alternate" hreflang="es" href="${esUrl}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="x-default" href="${esUrl}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/style.css">
<title>${esc(title)}</title><meta property="og:type" content="website"><meta property="og:site_name" content="CalculaTodo"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:url" content="${ownUrl}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication','name':c.title,'applicationCategory':'UtilitiesApplication','operatingSystem':'Any','isAccessibleForFree':true,'inLanguage':lang,'description':c.description,'url':ownUrl})}</script>
<script type="application/ld+json">${faqJson}</script>
</head><body data-tool="${tool.id}">
<header class="site-header"><a class="brand" href="${home}"><span class="brand-mark">C</span> CalculaTodo</a><nav aria-label="${lang==='es'?'Navegación principal':'Main navigation'}"><a href="${home}#herramientas">${nav.tools}</a><a href="${home}#sobre">${nav.about}</a></nav><a class="lang-toggle" href="${otherPath}" lang="${other}" hreflang="${other}" aria-label="${lang==='es'?'Switch to English':'Cambiar a español'}">${lang==='es'?'EN':'ES'}</a></header>
<main class="tool-main"><div class="breadcrumbs"><a href="${home}">CalculaTodo</a> / <span id="crumb">${esc(c.title)}</span></div>
<div class="tool-heading"><div class="eyebrow">${nav.label}</div><h1 id="toolTitle">${esc(c.title)}</h1><p id="toolDescription">${esc(c.description)}</p></div>
<section class="calculator" aria-label="${lang==='es'?'Calculadora':'Calculator'}"><div class="field-grid" id="fields"></div><div class="calc-actions"><button class="primary-btn" id="calculate" type="button">${lang==='es'?'Calcular':'Calculate'}</button><button class="secondary-btn" id="reset" type="button">${lang==='es'?'Reiniciar':'Reset'}</button></div><div class="result" id="result" role="status" aria-live="polite"><small id="resultLabel">${lang==='es'?'Resultado':'Result'}</small><strong></strong><p></p></div></section>
<article class="explanation"><h2>${nav.intro}</h2><p id="toolIntro">${esc(c.intro)}</p><h2 id="howTitle">${nav.how}</h2><p id="toolHow">${esc(c.how)}</p><h2 id="formulaTitle">${nav.formula}</h2><div class="formula" id="toolFormula">${esc(c.formula)}</div><h2 id="exampleTitle">${nav.example}</h2><p id="toolExample">${esc(c.example)}</p><p>${nav.caution}</p><h2 id="faqTitle">${nav.faq}</h2><div class="faq-list" id="toolFaq">${faqHtml}</div></article>
<div class="related"><strong>${nav.related}</strong><br>${relatedHtml}<br><a id="allTools" href="${home}#herramientas">${nav.back} →</a><div class="share-row"><button class="secondary-btn" id="shareTool" type="button">${nav.share}</button><span id="shareStatus" role="status" aria-live="polite"></span></div></div>
<div class="page-footer">© 2026 CalculaTodo · <a href="${lang==='es'?'/privacidad.html':'/en/privacy.html'}">${nav.privacy}</a> · <a href="${lang==='es'?'/contacto.html':'/en/contact.html'}">${nav.contact}</a></div>
</main><script src="/assets/tools-data.js"></script><script src="/assets/core.js"></script><script src="/assets/tool.js"></script>
</body></html>`;
}
// Pre-render tool links into the home pages so crawlers can discover them without JavaScript.
for (const [file, lang] of [[path.join(root, 'index.html'), 'es'], [path.join(root, 'en', 'index.html'), 'en']]) {
  let html = fs.readFileSync(file, 'utf8');
  const cards = tools.map(tool => `<a class="tool-card" href="${lang === 'es' ? `/herramientas/${tool.id}.html` : `/en/tools/${tool.id}.html`}"><div class="tool-top"><span class="tool-icon" aria-hidden="true">${esc(tool.icon)}</span><span class="arrow" aria-hidden="true">↗</span></div><h3>${esc(tool[lang].title)}</h3><p>${esc(tool[lang].short)}</p><span class="tag">${esc(categories[lang][tool.category])}</span></a>`).join('\n');
  html = html.replace(/<!-- TOOL_CARDS_START -->[\s\S]*?<!-- TOOL_CARDS_END -->/, `<!-- TOOL_CARDS_START -->${cards}<!-- TOOL_CARDS_END -->`);
  fs.writeFileSync(file, html);
}
const urls = [];
for (const tool of tools) {
  const esPath = path.join(esDir, `${tool.id}.html`);
  const enPath = path.join(enDir, `${tool.id}.html`);
  fs.writeFileSync(esPath, toolPage(tool, 'es'));
  fs.writeFileSync(enPath, toolPage(tool, 'en'));
  urls.push(`${siteUrl}/herramientas/${tool.id}.html`, `${siteUrl}/en/tools/${tool.id}.html`);
}
const staticUrls = ['/', '/en/', '/privacidad.html', '/en/privacy.html', '/contacto.html', '/en/contact.html'];
const sitemapUrls = [...staticUrls.map(p => `${siteUrl}${p}`), ...urls].sort();
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapUrls.map(url => {
  const match = url.match(/\/(?:herramientas|en\/tools)\/([^/]+)\.html$/);
  let alternates = '';
  if (match) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/herramientas/${match[1]}.html"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/tools/${match[1]}.html"/>`;
  else if (url.endsWith('/en/')) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/"/>`;
  else if (url.endsWith('/')) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/"/>`;
  else if (url.endsWith('/privacidad.html')) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/privacidad.html"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/privacy.html"/>`;
  else if (url.endsWith('/en/privacy.html')) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/privacidad.html"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/privacy.html"/>`;
  else if (url.endsWith('/contacto.html')) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/contacto.html"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/contact.html"/>`;
  else if (url.endsWith('/en/contact.html')) alternates = `<xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/contacto.html"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/contact.html"/>`;
  return `<url><loc>${url}</loc>${alternates}</url>`;
}).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Generated ${tools.length * 2} localized calculator pages and sitemap for ${siteUrl}`);
