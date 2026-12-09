import fs from "node:fs/promises";
import sharp from "sharp";

const burst = await fs.readFile("public/brand/burst.svg");
const apple = await sharp({
  create: { width: 180, height: 180, channels: 4, background: "#141A4D" },
}).composite([{ input: await sharp(burst).resize(132, 132).png().toBuffer(), left: 24, top: 24 }]).png().toBuffer();
await fs.writeFile("src/app/apple-icon.png", apple);
const icon = await sharp({
  create: { width: 64, height: 64, channels: 4, background: "#141A4D" },
}).composite([{ input: await sharp(burst).resize(48, 48).png().toBuffer(), left: 8, top: 8 }]).png().toBuffer();
await fs.writeFile("src/app/icon.png", icon);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 64;
header[7] = 64;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(icon.length, 14);
header.writeUInt32LE(22, 18);
await fs.writeFile("src/app/favicon.ico", Buffer.concat([header, icon]));
console.log("Generated Spotlight burst favicon, icon and Apple touch icon.");
