/**
 * One-off image optimization script (audit fix M1/L1).
 * - Converts every PNG/JPEG in public/images to WebP (max width 1600, q82)
 * - Recompresses the HD logo in place (resized to 512px, palette PNG)
 * - Regenerates src/app/icon.png (64px) and src/app/apple-icon.png (180px)
 * - Deletes unreferenced source images after conversion
 * Run with:  node scripts/optimize-images.mjs
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = path.join(process.cwd(), 'public', 'images');
const KEEP_AS_PNG = new Set(['alvision-media-hd-logo.png']);
const UNREFERENCED = new Set(['Guru image.png', 'Alvision Media HD logo.png', 'Jajabordiary.png', 'service_affiliate.png', 'service_email.png']);

async function run() {
  const files = fs.readdirSync(dir).filter(f => /\.(png|jpe?g)$/i.test(f));
  const report = [];
  for (const file of files) {
    const src = path.join(dir, file);
    const before = fs.statSync(src).size;
    if (UNREFERENCED.has(file)) {
      fs.unlinkSync(src);
      report.push({ file, action: 'deleted (unreferenced)', before });
      continue;
    }
    if (KEEP_AS_PNG.has(file)) {
      const buf = await sharp(src).resize({ width: 512, withoutEnlargement: true }).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
      fs.writeFileSync(src, buf);
      report.push({ file, action: 'recompressed png', before, after: buf.length });
      continue;
    }
    const webpName = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const buf = await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    fs.writeFileSync(path.join(dir, webpName), buf);
    fs.unlinkSync(src);
    report.push({ file: `${file} -> ${webpName}`, action: 'converted webp', before, after: buf.length });
  }

  // Icons from the (now compressed) logo
  const logo = path.join(dir, 'alvision-media-hd-logo.png');
  const icon64 = await sharp(logo).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ palette: true, compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(process.cwd(), 'src', 'app', 'icon.png'), icon64);
  const icon180 = await sharp(logo).resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ palette: true, compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(process.cwd(), 'src', 'app', 'apple-icon.png'), icon180);
  report.push({ file: 'src/app/icon.png + apple-icon.png', action: 'regenerated small icons' });

  // Remove redundant public icon duplicates
  for (const dup of ['favicon.png', 'icon.png']) {
    const p = path.join(process.cwd(), 'public', dup);
    if (fs.existsSync(p)) { fs.unlinkSync(p); report.push({ file: `public/${dup}`, action: 'deleted (duplicate icon)' }); }
  }

  let totalBefore = 0, totalAfter = 0;
  for (const r of report) { totalBefore += r.before || 0; totalAfter += r.after || 0; }
  console.table(report.map(r => ({ ...r, beforeKB: Math.round((r.before || 0) / 1024), afterKB: Math.round((r.after || 0) / 1024) })));
  console.log(`Total: ${Math.round(totalBefore / 1024)} KB -> ${Math.round(totalAfter / 1024)} KB (excludes deleted files)`);
}

run().catch(e => { console.error(e); process.exit(1); });
