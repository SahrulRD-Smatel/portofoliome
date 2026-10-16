// Generates WebP versions of all PNG/JPG assets at build/dev time.
// Runs automatically via `predev` and `prebuild` npm hooks.
// The site references *.webp URLs; originals stay in git, WebP is build output.
import { readdir, stat } from "node:fs/promises";
import { join, extname, basename } from "node:path";
import { existsSync } from "node:fs";

const QUALITY = 80;
const ROOTS = ["public/projects", "public/certificates"];
const EXTRA_FILES = ["public/profile.jpg"];

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error(
    "[optimize-images] ERROR: 'sharp' is not installed. Run `npm install` first."
  );
  process.exit(1);
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/\.(png|jpe?g)$/i.test(entry.name)) yield p;
  }
}

function isValidWebp(buf) {
  return buf.length > 12 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP";
}

let converted = 0;
let skipped = 0;

async function processFile(srcPath) {
  const dir = srcPath.slice(0, srcPath.lastIndexOf("/"));
  const base = basename(srcPath, extname(srcPath));
  const outPath = join(dir, `${base}.webp`);

  try {
    if (existsSync(outPath)) {
      const [srcStat, outStat] = await Promise.all([stat(srcPath), stat(outPath)]);
      if (outStat.mtimeMs >= srcStat.mtimeMs) {
        // Self-heal: regenerate if the existing .webp is corrupt/not real WebP
        const { readFile } = await import("node:fs/promises");
        const buf = await readFile(outPath);
        if (isValidWebp(buf)) {
          skipped++;
          return;
        }
        console.log(`[optimize-images] regenerating invalid ${outPath}`);
      }
    }
    await sharp(srcPath).webp({ quality: QUALITY }).toFile(outPath + ".tmp");
    const { rename } = await import("node:fs/promises");
    await rename(outPath + ".tmp", outPath);
    converted++;
  } catch (err) {
    console.error(`[optimize-images] FAILED ${srcPath}: ${err.message}`);
    process.exitCode = 1;
  }
}

const files = [];
for (const root of ROOTS) {
  if (existsSync(root)) for await (const f of walk(root)) files.push(f);
}
for (const f of EXTRA_FILES) if (existsSync(f)) files.push(f);

await Promise.all(files.map(processFile));
console.log(`[optimize-images] done: ${converted} converted, ${skipped} up-to-date (${files.length} sources)`);
