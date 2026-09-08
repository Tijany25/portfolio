import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
sharp(path.join(root, "assets/blender/neural-knot.png"))
  .webp({ quality: 90 })
  .toFile(path.join(root, "public/assets/neural-knot.webp"))
  .then(({ size }) => console.log(`Optimized hero: ${size} bytes`))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
