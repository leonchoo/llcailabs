const fs = require('fs');
const path = 'D:/llcailabs/llcailabs-site/build.mjs';
let s = fs.readFileSync(path, 'utf8');

const NL = s.includes('\r\n') ? '\r\n' : '\n';
const enOld = `    readInEn: 'Read in English',${NL}    forAndroid: 'for Android',`;
const enNew = `    readInEn: 'Read in English',${NL}    appIcon: 'app icon',${NL}    forAndroid: 'for Android',`;
const msOld = `    readInEn: 'Baca dalam Bahasa Inggeris',${NL}    forAndroid: 'untuk Android',`;
const msNew = `    readInEn: 'Baca dalam Bahasa Inggeris',${NL}    appIcon: 'ikon aplikasi',${NL}    forAndroid: 'untuk Android',`;

if (!s.includes(enOld)) throw new Error('en anchor not found');
if (!s.includes(msOld)) throw new Error('ms anchor not found');

s = s.replace(enOld, enNew).replace(msOld, msNew);
fs.writeFileSync(path, s);
console.log('newline:', JSON.stringify(NL), 'appIcon occurrences:', (s.match(/appIcon/g) || []).length);
