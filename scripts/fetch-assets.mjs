// Mirrors every image the site uses from the client's existing site into dist/assets/img,
// so the new site never depends on the old URLs after deploy. Runs in CI (network allowed).
import fs from 'node:fs';
import path from 'node:path';

const manifest = JSON.parse(fs.readFileSync('dist/assets/manifest.json', 'utf8'));
const outDir = 'dist/assets/img';
fs.mkdirSync(outDir, { recursive: true });

async function get(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (site-mirror; Silver Fox Production ATL)' }, redirect: 'follow' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 500) throw new Error('too small');
      return buf;
    } catch (e) { if (i === tries) throw e; await new Promise(r => setTimeout(r, 800 * i)); }
  }
}

const jobs = Object.entries(manifest);
let ok = 0; const failed = [];
const queue = [...jobs];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const [name, { url }] = queue.shift();
    try {
      let buf;
      try { buf = await get(url); }
      catch (e) { // big flyer missing: fall back to the small version
        if (/\/b_/.test(url)) buf = await get(url.replace('/b_', '/s_')); else throw e;
      }
      fs.writeFileSync(path.join(outDir, name), buf); ok++;
    } catch (e) { failed.push(`${name} <- ${url} (${e.message})`); }
  }
}));
console.log(`mirrored ${ok}/${jobs.length} images`);
if (failed.length) console.warn('FAILED:\n' + failed.join('\n'));
if (failed.length > jobs.length * 0.25) { console.error('too many failures'); process.exit(1); }
