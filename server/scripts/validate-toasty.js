import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["controllers", "middlewares", "routes", "utils"];
const TOASTY_FILE = path.join(ROOT, "constants/toasty.constant.js");

const getFiles = (dir) => {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) return getFiles(fullPath);

    return /\.(js|mjs|cjs)$/.test(entry.name) ? [fullPath] : [];
  });
};

const getToastyKeys = (content) => {
  const keys = new Set();

  const regex = /Toasty((?:\.[a-zA-Z_$][\w$]*)+)/g;

  for (const match of content.matchAll(regex)) {
    keys.add(match[1].slice(1));
  }

  return [...keys];
};

const checkToasty = () => {
  if (!fs.existsSync(TOASTY_FILE)) {
    console.error("Toasty constant file not found.");
    process.exitCode = 1;
    return;
  }

  const constantContent = fs.readFileSync(TOASTY_FILE, "utf-8");

  const sourceFiles = SOURCE_DIRS.flatMap((dir) =>
    getFiles(path.join(ROOT, dir)),
  );

  const missing = [];

  for (const file of sourceFiles) {
    const content = fs.readFileSync(file, "utf-8");
    const keys = getToastyKeys(content);

    for (const key of keys) {
      const keyPath = key.split(".");
      let current = constantContent;

      // Check nested Toasty properties.
      let found = true;

      for (const part of keyPath) {
        const regex = new RegExp(`\\b${part}\\s*:`);

        if (!regex.test(current)) {
          found = false;
          break;
        }
      }

      if (!found) {
        missing.push({
          file: path.relative(ROOT, file),
          key: `Toasty.${key}`,
        });
      }
    }
  }

  if (missing.length) {
    console.error("\nMissing Toasty constants:\n");

    missing.forEach(({ file, key }) => {
      console.error(`❌ ${key} → ${file}`);
    });

    process.exitCode = 1;
    return;
  }

  console.log("\n✅ All Toasty references are valid.");
};

checkToasty();
