const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
global.window = {};
require('../assets/tools-data.js');
const tools = global.window.CALCULATODO_TOOLS;

test('catalogue contains ten unique tools with complete ES and EN copy', () => {
  assert.equal(tools.length, 10);
  assert.equal(new Set(tools.map(t => t.id)).size, 10);
  for (const tool of tools) {
    for (const lang of ['es','en']) {
      assert.ok(tool[lang].title.length > 5, `${tool.id} ${lang} title`);
      assert.ok(tool[lang].description.length > 30, `${tool.id} ${lang} description`);
      assert.ok(tool[lang].intro.length > 50, `${tool.id} ${lang} intro`);
      assert.ok(tool[lang].faq.length >= 2, `${tool.id} ${lang} FAQs`);
    }
  }
});

test('home pages contain static tool links for search discovery', () => {
  const root = path.resolve(__dirname, '..');
  for (const [file, prefix] of [['index.html','/herramientas/'],['en/index.html','/en/tools/']]) {
    const html = fs.readFileSync(path.join(root,file),'utf8');
    for (const tool of tools) assert.ok(html.includes(`${prefix}${tool.id}.html`), `${file} link for ${tool.id}`);
  }
});
