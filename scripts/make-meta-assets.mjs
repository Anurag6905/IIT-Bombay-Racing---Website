// Builds favicon PNG/ICO, apple-touch-icon and the Open Graph share image from brand assets.
import sharp from "sharp";
import fs from "node:fs";

// Favicon and app icons come from the official white-text logo (IIT Bombay and NRB Bearings in white), transparent background.
const logo = await sharp("assets-src/logos/logo-white.svg", { density: 72, limitInputPixels: false }).trim().toBuffer();
const square = (size, background = { r: 0, g: 0, b: 0, alpha: 0 }) =>
  sharp(logo).resize(size, size, { fit: "contain", background }).flatten(background.alpha === 0 ? false : { background }).png().toBuffer();
fs.writeFileSync("public/favicon.png", await square(96));
fs.writeFileSync("public/apple-touch-icon.png", await sharp(await square(150)).extend({ top: 15, bottom: 15, left: 15, right: 15, background: "#07060c" }).flatten({ background: "#07060c" }).png().toBuffer());
fs.writeFileSync("public/icon-192.png", await square(192));
fs.writeFileSync("public/icon-512.png", await square(512));
// ICO with 16, 32 and 48 px PNG images
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((n) => square(n)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((n, i) => {
  const o = 6 + i * 16;
  header.writeUInt8(n, o); header.writeUInt8(n, o + 1); header.writeUInt8(0, o + 2); header.writeUInt8(0, o + 3);
  header.writeUInt16LE(1, o + 4); header.writeUInt16LE(32, o + 6);
  header.writeUInt32LE(pngs[i].length, o + 8); header.writeUInt32LE(offset, o + 12);
  offset += pngs[i].length;
});
fs.writeFileSync("public/favicon.ico", Buffer.concat([header, ...pngs]));
// OG image 1200x630
const photo = await sharp("assets-src/photos/e14-pitlane.jpg").rotate().resize(1200, 630, { fit: "cover", position: "attention" }).modulate({ brightness: 0.55 }).toBuffer();
const shade = Buffer.from(`<svg width="1200" height="630"><defs><linearGradient id="a" x1="0" x2="1"><stop offset="0" stop-color="#07060c" stop-opacity=".95"/><stop offset=".6" stop-color="#07060c" stop-opacity=".2"/></linearGradient><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#16384D"/><stop offset=".4" stop-color="#493787"/><stop offset=".7" stop-color="#923381"/><stop offset="1" stop-color="#CA2E66"/></linearGradient></defs><rect width="1200" height="630" fill="url(#a)"/><rect y="618" width="1200" height="12" fill="url(#b)"/><text x="64" y="470" font-family="Arial Black, Arial" font-weight="900" font-size="54" fill="#fff">India's pioneering Formula Student</text><text x="64" y="535" font-family="Arial Black, Arial" font-weight="900" font-size="54" fill="#ff6aa0">Electric &amp; Driverless team</text></svg>`);
const ogLogo = await sharp("public/img/brand/logo-white.png").resize({ height: 150 }).toBuffer();
fs.mkdirSync("public/img", { recursive: true });
await sharp(photo).composite([{ input: shade }, { input: ogLogo, left: 64, top: 64 }]).jpeg({ quality: 82, mozjpeg: true }).toFile("public/img/og.jpg");
console.log("meta assets done");
