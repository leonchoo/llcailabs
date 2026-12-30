const fs = require('fs');
const d = require('D:/llcailabs/llcailabs-site/products.json');
const p = d.products.find(x => x.slug === 'snapledger');
console.log(JSON.stringify(p, null, 1));
console.log('--- keys of every product ---');
for (const x of d.products) console.log(x.slug, Object.keys(x).join(','));
console.log('--- assets/products dirs ---');
const base = 'D:/llcailabs/llcailabs-site/docs/assets/products';
for (const dir of fs.readdirSync(base)) {
  const files = fs.readdirSync(base + '/' + dir);
  console.log(dir, files.length, files.slice(0, 12).join(' '));
}
