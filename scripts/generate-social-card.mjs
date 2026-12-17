import { readFile } from 'node:fs/promises';
import path from 'node:path';

const publicRoot = path.resolve('public/assets');
const mark = await readFile(path.join(publicRoot, 'brand/foody-symbol-black.svg'), 'utf8');
const word = await readFile(path.join(publicRoot, 'logo.svg'), 'utf8');
const width = 1200;
const height = 630;
const square = (width - height) / 2;
const panelWidth = square - 9;

// Use the same logo proportions and optical alignment as the site header.
function brand(white) {
  const place = (source, x, y, w, h) => source
    .replace('<svg ', '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ')
    .replaceAll(/fill="#(?:171717|000000)"/g, white ? 'fill="#ffffff"' : 'fill="#000000"');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="352" height="102">' +
    place(mark, 0, 4, 88, 88) + place(word, 112, 48 - 240 * 51 / 348, 240, 240 * 128 / 348) +
    '</svg>';
  return Buffer.from(svg);
}
const shading = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">' +
  '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.30" stop-opacity="0"/>' +
  '<stop offset="0.65" stop-opacity=".62"/><stop offset="1" stop-opacity=".90"/></linearGradient>' +
  '<rect width="1200" height="630" fill="url(#g)"/></svg>');

// Each square device picture is already localized. Neighbouring photos add
// context on wide previews, while the centre still works as a standalone tile.
const devices = {
  home:     ['service/order-', 'register-victa-mini', 'kitchen-israel'],
  register: ['cafe-israel', 'register-victa-mini', 'service-pizzeria'],
  online:   ['panorama-bakery', 'order', 'panorama-cafe'],
  display:  ['cuisine-service', 'tickets', 'ticket-au-passe'],
  portable: ['service-tel-aviv', 'victa-portable', 'comptoir-cafe'],
};

// Focal points expressed as proportions of the available crop on each axis.
const focus = {
  'cafe-israel': [.66, .14], 'kitchen-israel': [.71, .09], 'service-tel-aviv': [.58, .08],
  'cuisine-service': [.58, .10], 'service-boulangerie': [.55, .12], 'service-pizzeria': [.62, .82],
  'comptoir-cafe': [.5, .88], 'retail-israel': [.55, .12], 'service-comptoir': [.5, .52],
  'service/order-': [.44, .50], qr: [.5, .07],
};

export async function renderSocialPhoto(sharp, card) {
  const { scene, subject } = card.photo;
  const home = scene === 'home';
  const layers = [];
  async function shot(name, left, w, h) {
    const filename = name.endsWith('-') ? name + card.lang : name;
    const file = name === 'qr' ? path.join(publicRoot, 'img/sectors/carousel-qr.png')
      : path.join(publicRoot, 'marketing', filename + '.webp');
    const { width: sw, height: sh } = await sharp(file).metadata();
    const scale = Math.max(w / sw, h / sh);
    const rw = Math.max(w, Math.round(sw * scale)), rh = Math.max(h, Math.round(sh * scale));
    const [x, y] = focus[name] ?? [.5, .5];
    const input = await sharp(file).resize(rw, rh, { fit: 'fill' })
      .extract({ left: Math.round((rw - w) * x), top: Math.round((rh - h) * y), width: w, height: h })
      .png().toBuffer();
    layers.push({ input, left, top: 0 });
  }
  if (devices[scene]) {
    const [start, device, end] = devices[scene];
    await shot(start, 0, panelWidth, height);
    await shot('service/' + device + '-', square, height, home ? 474 : height);
    await shot(end, width - panelWidth, panelWidth, height);
  } else {
    await shot(scene, 0, width, height);
  }
  if (home) {
    layers.push({ input: brand(false), left: 424, top: 502 });
  } else {
    layers.push({ input: shading, left: 0, top: 0 });
    const family = card.lang === 'he' ? 'Heebo' : 'Manrope';
    const fontfile = path.join(publicRoot, 'fonts', family.toLowerCase() + '-600.ttf');
    const text = subject.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    // Measure the complete localized line so acronyms stay with their labels.
    let title;
    for (let size = 56; size >= 38; size -= 2) {
      title = await sharp({ text: {
        text: '<span foreground="#ffffff">' + text + '</span>',
        font: family + ' SemiBold ' + size, fontfile, dpi: 72, rgba: true,
      } }).png().toBuffer({ resolveWithObject: true });
      if (title.info.width <= 550) break;
    }
    const { width: w, height: h } = title.info;
    if (w > 550 || h > 80) throw new Error('Headline outside square: ' + card.image);
    const top = height - 52 - h;
    layers.push({ input: brand(true), left: 424, top: top - 132 });
    layers.push({ input: title.data, left: Math.round((width - w) / 2), top });
  }
  const jpeg = await sharp({ create: { width, height, channels: 3, background: '#fff' } })
    .composite(layers).jpeg({ quality: 85, chromaSubsampling: '4:4:4', mozjpeg: true }).toBuffer();
  if (jpeg.length > 300_000) throw new Error('Oversize preview: ' + card.image);
  return jpeg;
}
