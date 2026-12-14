// 元画像を長辺1200pxのWebPに変換する（ffmpeg/libwebp 使用）
// 使い方: node tools/convert-flyers.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const SRC_DIR = 'images';
const ORIG_DIR = path.join(SRC_DIR, 'original');
const MAX_EDGE = 1200;
const QUALITY = 82;

function probe(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height',
    '-of', 'csv=p=0:s=x', file
  ]).toString().trim().split('\n')[0];
  const [w, h] = out.split('x').map(Number);
  return { w, h };
}

function target(w, h) {
  const long = Math.max(w, h);
  if (long <= MAX_EDGE) return { w, h };          // 小さい画像は拡大しない
  const s = MAX_EDGE / long;
  return { w: Math.round(w * s), h: Math.round(h * s) };
}

if (!fs.existsSync(ORIG_DIR)) fs.mkdirSync(ORIG_DIR, { recursive: true });

const files = fs.readdirSync(SRC_DIR)
  .filter(f => /\.(png|jpe?g)$/i.test(f))
  .filter(f => fs.statSync(path.join(SRC_DIR, f)).isFile())
  .sort();

const manifest = {};
let before = 0, after = 0;

for (const f of files) {
  const src = path.join(SRC_DIR, f);
  const base = f.replace(/\.(png|jpe?g)$/i, '');
  const webp = path.join(SRC_DIR, base + '.webp');

  const { w, h } = probe(src);
  const t = target(w, h);

  execFileSync('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', src,
    '-vf', `scale=${t.w}:${t.h}:flags=lanczos`,
    '-c:v', 'libwebp', '-quality', String(QUALITY), '-compression_level', '6',
    webp
  ]);

  const sBefore = fs.statSync(src).size;
  const sAfter = fs.statSync(webp).size;
  before += sBefore;
  after += sAfter;

  manifest[f] = { webp: base + '.webp', width: t.w, height: t.h };

  fs.renameSync(src, path.join(ORIG_DIR, f));   // 元画像は images/original/ に退避

  console.log(
    f.padEnd(40),
    `${w}x${h}`.padStart(11), '->', `${t.w}x${t.h}`.padEnd(10),
    (sBefore / 1048576).toFixed(2).padStart(7) + 'MB ->',
    (sAfter / 1048576).toFixed(2).padStart(6) + 'MB'
  );
}

fs.writeFileSync(path.join('tools', 'flyer-manifest.json'), JSON.stringify(manifest, null, 2));

console.log('\n--- 合計 ---');
console.log('変換前:', (before / 1048576).toFixed(1) + 'MB');
console.log('変換後:', (after / 1048576).toFixed(1) + 'MB');
console.log('削減  :', ((1 - after / before) * 100).toFixed(1) + '%');
