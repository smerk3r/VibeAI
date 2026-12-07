const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico');

(async () => {
  const root = path.resolve(__dirname, '..');
  const svg = fs.readFileSync(path.join(root, 'assets', 'icon.svg'));
  const png = await sharp(svg).resize(256, 256).png().toBuffer();
  fs.writeFileSync(path.join(root, 'assets', 'icon.png'), await sharp(svg).resize(512, 512).png().toBuffer());
  fs.writeFileSync(path.join(root, 'assets', 'icon.ico'), await pngToIco(png));
})().catch(error => { console.error(error); process.exit(1); });
