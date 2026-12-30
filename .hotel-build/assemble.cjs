// Reassemble the shared PDF data before Netlify publishes the site.
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const path = require('node:path');
const files = require('./catalogues.json');
const parts = fs.readdirSync(__dirname).filter(n => /^part-\d+\.bin$/.test(n)).sort();
const data = Buffer.concat(parts.map(n => fs.readFileSync(path.join(__dirname, n))));
const out = path.resolve(__dirname, '..', 'katalogi');
fs.mkdirSync(out, {recursive:true});
if (Object.keys(files).length !== 6) throw Error('Expected six hotel catalogues');
for (const [name, {sha256, ranges}] of Object.entries(files)) {
  if (!/^Niedzwieccy_Hotel\w+_v15\.pdf$/.test(name)) throw Error('Invalid catalogue filename');
  const pdf = Buffer.concat(ranges.map(([start,end]) => data.subarray(start,end)));
  if (createHash('sha256').update(pdf).digest('hex') !== sha256) throw Error('PDF check failed: '+name);
  fs.writeFileSync(path.join(out,name), pdf);
  console.log('Verified '+name);
}
