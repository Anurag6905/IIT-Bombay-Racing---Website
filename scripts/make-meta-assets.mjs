// Builds favicon PNG/ICO, apple-touch-icon and the Open Graph share image from brand assets.
import sharp from "sharp";
import fs from "node:fs";

const svg = fs.readFileSync("public/favicon.svg");
await sharp(svg, { density: 600 }).resize(180, 180).png().toFile("public/apple-touch-icon.png");
await sharp(svg, { density: 600 }).resize(512, 512).png().toFile("public/icon-512.png");
await sharp(svg, { density: 600 }).resize(192, 192).png().toFile("public/icon-192.png");
// ICO containing a single 32px PNG
const png32 = await sharp(svg, { density: 300 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
fs.writeFileSync("public/favicon.ico", Buffer.concat([header, png32]));
// OG image 1200x630
const photo = await sharp("assets-src/photos/e14-pitlane.jpg").rotate().resize(1200, 630, { fit: "cover", position: "attention" }).modulate({ brightness: 0.55 }).toBuffer();
const shade = Buffer.from(`<svg width="1200" height="630"><defs><linearGradient id="a" x1="0" x2="1"><stop offset="0" stop-color="#07060c" stop-opacity=".95"/><stop offset=".6" stop-color="#07060c" stop-opacity=".2"/></linearGradient><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#16384D"/><stop offset=".4" stop-color="#493787"/><stop offset=".7" stop-color="#923381"/><stop offset="1" stop-color="#CA2E66"/></linearGradient></defs><rect width="1200" height="630" fill="url(#a)"/><rect y="618" width="1200" height="12" fill="url(#b)"/><text x="64" y="470" font-family="Arial Black, Arial" font-weight="900" font-size="54" fill="#fff">India's pioneering Formula Student</text><text x="64" y="535" font-family="Arial Black, Arial" font-weight="900" font-size="54" fill="#ff6aa0">Electric &amp; Driverless team</text></svg>`);
const logo = await sharp("public/img/brand/logo-white.png").resize({ height: 150 }).toBuffer();
fs.mkdirSync("public/img", { recursive: true });
await sharp(photo).composite([{ input: shade }, { input: logo, left: 64, top: 64 }]).jpeg({ quality: 82, mozjpeg: true }).toFile("public/img/og.jpg");
console.log("meta assets done");
