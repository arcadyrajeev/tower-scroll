// Put your originals in frames-raw/ (numbered in order), then run: npm run frames
import fs from "node:fs/promises";
import sharp from "sharp";

const files = (await fs.readdir("frames-raw"))
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

if (!files.length) {
  console.error("No images in frames-raw/. Nothing changed.");
  process.exit(1);
}

await fs.rm("public/frames", { recursive: true, force: true });
await fs.mkdir("public/frames", { recursive: true });

for (const [i, file] of files.entries()) {
  const out = `public/frames/frame-${String(i + 1).padStart(2, "0")}.webp`;
  await sharp(`frames-raw/${file}`).resize(1600, 900, { fit: "cover" }).webp({ quality: 74 }).toFile(out);
  console.log(`${file} -> ${out}`);
}
