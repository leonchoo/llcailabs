const d = require('D:/llcailabs/llcailabs-site/products.json');
console.log(JSON.stringify(d.products.map(p => ({ slug: p.slug, section: p.section, name: p.name, pkg: p.packageId, type: p.type, cat: p.category })), null, 1));
console.log('brand:', JSON.stringify(d.brand, null, 1));
console.log('unlisted:', JSON.stringify(d.unlisted.map(u => u.slug)));
