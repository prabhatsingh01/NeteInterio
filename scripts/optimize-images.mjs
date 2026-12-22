// Existing files are kept, so re-runs only encode what is new. Pass --force after replacing a source image or changing a crop.
// Turns assets-source/ into responsive AVIF and WebP files plus a manifest the <Picture> component reads.
import sharp from 'sharp';
import { mkdir, writeFile, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => path.join(root, 'assets-source', f);
const pub = path.join(root, 'client/public');
const WIDTHS = [480, 800, 1200, 1600];

// `crop` removes blank margins baked into the supplied files: [left, top, width, height]
const photos = {
  hero: { file: 'hero.png' },
  'services-banner': { file: 'services-banner.png' },
  'material-board': { file: 'material-board.png', background: '#f3eee6' },
  alcove: { file: 'alcove.png', alpha: true },
  'bedroom-3': {}, 'bedroom-4': {},
  'bedroom-view-1': { crop: [47, 138, 1275, 717] },
  'bedroom-view-2': { crop: [48, 138, 1275, 717] },
  'bedroom-5': {}, 'bedroom-5-1': { crop: [0, 0, 1115, 815] }, 'bedroom-5-2': {},
  'breakfast-counter': {}, chamber: {}, conference: {}, workspace: {}, 'office-workstation': {},
  'dining-area': {}, 'false-ceiling-1': {}, 'false-ceiling-2': {}, library: {},
  'living-room-1': {}, 'living-room-2': {}, 'living-room-4': {},
  'modular-kitchen-4': {}, 'modular-kitchen-5': {}, 'modular-kitchen-6': {}, 'modular-kitchen-6-1': {},
  'corporate-reception': { crop: [50, 0, 1132, 603] },
  'hospitality-reception': { crop: [223, 0, 1057, 720] },
  'rooftop-restaurant': {}, salon: { crop: [43, 0, 1139, 603] }, cafe: {}, 'cafe-top-view': {},
};

const outDir = path.join(pub, 'images');
if (process.argv.includes('--force')) await rm(outDir, { recursive: true, force: true });
const missing = (file) => stat(file).then(() => false, () => true);
const once = async (file, make) => { if (await missing(file)) await make().toFile(file); };
await mkdir(path.join(outDir, 'og'), { recursive: true });
await mkdir(path.join(pub, 'brand'), { recursive: true });

const manifest = {};
async function emit(name, base, { alpha = false, og = true } = {}) {
  const { data, info } = await base.png().toBuffer({ resolveWithObject: true });
  const widths = [...new Set([...WIDTHS.filter((w) => w < info.width), Math.min(info.width, 1600)])];
  await Promise.all(widths.flatMap((w) => [
    once(path.join(outDir, `${name}-${w}.avif`), () => sharp(data).resize(w).avif({ quality: 52, effort: 3 })),
    once(path.join(outDir, `${name}-${w}.webp`), () => sharp(data).resize(w).webp({ quality: 74 })),
  ]));
  if (og && !alpha) await once(path.join(outDir, 'og', `${name}.jpg`), () => sharp(data).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }));
  const { dominant: d } = await sharp(data).stats();
  manifest[name] = { w: info.width, h: info.height, widths, ...(alpha ? {} : { color: `rgb(${d.r} ${d.g} ${d.b})` }) };
}

const entries = Object.entries(photos);
for (let i = 0; i < entries.length; i += 6) {
  await Promise.all(entries.slice(i, i + 6).map(([name, o]) => {
    let img = sharp(src(o.file ?? `${name}.jpg`));
    if (o.crop) { const [left, top, width, height] = o.crop; img = img.extract({ left, top, width, height }); }
    if (o.background) img = img.flatten({ background: o.background });
    return emit(name, img, o);
  }));
}

// The material board, separated into the five groups that drift apart on the home page.
const board = await sharp(src('material-board.png')).ensureAlpha().png().toBuffer();
const W = 1536, H = 1024;
const masks = {
  'board-marble': '<path d="M0 0H741V600H534V556H0Z"/>',
  'board-wood': '<path d="M0 560H534V604H690V1024H0Z"/>',
  'board-terrazzo': '<path d="M741 0H1103V716H1130V1024H780V716H741Z"/>',
  'board-travertine': '<rect x="1103" y="0" width="433" height="584"/>',
  'board-stone': '<rect x="1130" y="584" width="406" height="440"/>',
};
await Promise.all(Object.entries(masks).map(async ([name, shape]) => {
  const layer = await sharp(board).composite([{ input: Buffer.from(`<svg width="${W}" height="${H}">${shape}</svg>`), blend: 'dest-in' }]).png().toBuffer();
  await emit(name, sharp(layer).resize(1200), { alpha: true, og: false });
}));

// Plain letter icon until there is a logo for the new name.
const icon = (size) => sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#863640"/><path d="M19 47V17h4.6l17.8 22.6V17H45v30h-4.200L22.600 23.900V47z" fill="#faf7f2"/></svg>'), { density: 600 }).resize(size, size).png();
await Promise.all([[32, 'icon-32'], [192, 'icon-192'], [512, 'icon-512'], [180, 'apple-touch-icon']].map(([size, name]) => icon(size).toFile(path.join(pub, 'brand', `${name}.png`))));

await writeFile(path.join(root, 'client/src/data/images.json'), JSON.stringify(manifest, null, 1));
console.log(`${Object.keys(manifest).length} images written`);
