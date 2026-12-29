// One-off: crops and converts the client's photos from raw-img/ into public/img/ (WebP). Not part of `npm run build`.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const out = "public/img/";
mkdirSync(out, { recursive: true });
const jobs = [
  { src: "E795832B-B959-4599-9A84-F53F9D77F496-1.jpeg", name: "hero-portrait", crop: { left: 420, top: 0, width: 1250, height: 1667 }, widths: [480, 720, 1000], gray: true },
  { src: "salon-img-1-2048x1753.jpg", name: "space-mirrors", crop: { left: 250, top: 0, width: 1750, height: 1753 }, widths: [600, 900, 1300], gray: true },
  { src: "dnister-hotel-blackwhite.jpg", name: "space-hotel", crop: { left: 0, top: 0, width: 400, height: 500 }, widths: [400], gray: true },
  { src: "GAL-2.jpg", name: "occasion-bride", crop: { left: 20, top: 0, width: 640, height: 800 }, widths: [480, 640], gray: true },
  { src: "founder.jpg", name: "courses-founder", crop: { left: 260, top: 0, width: 2048, height: 2560 }, widths: [480, 760, 1000], gray: true },
  { src: "J23HPfuelQ62NiEVjiPVw-1.jpeg", name: "shop-contour", widths: [400, 600] },
  { src: "charlotte-tilbury-luxury-palette-pillow-talk-800x800.png", name: "shop-palette", widths: [400, 600], flatten: true },
  { src: "Pillowtalk_BLW_Original_Packshot.jpg", name: "shop-wand", widths: [400, 500] },
];
for (const j of jobs) {
  for (const w of j.widths) {
    let img = sharp("raw-img/" + j.src);
    if (j.crop) img = img.extract(j.crop);
    if (j.flatten) img = img.flatten({ background: "#ffffff" });
    if (j.gray) img = img.grayscale();
    await img.resize({ width: w }).webp({ quality: 74 }).toFile(`${out}${j.name}-${w}.webp`);
  }
}
// Monogram B in the light colour of the concept (#FBF7F1) for the dark wall: keep alpha, replace RGB.
const { data, info } = await sharp("raw-img/cropped-soloB-256-dark-270x270.png").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) { data[i] = 0xfb; data[i + 1] = 0xf7; data[i + 2] = 0xf1; }
await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).resize(128).webp({ quality: 90 }).toFile(out + "monogram-light.webp");
await sharp("raw-img/cropped-soloB-256-dark-270x270.png").resize(64).png().toFile("public/favicon.png");
console.log("done");
