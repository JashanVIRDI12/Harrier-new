/**
 * Build a cPanel-ready public_html folder and public_html.zip
 * from the Next.js static export (`out/`).
 */
import { cp, rm, mkdir, access } from "fs/promises";
import { join } from "path";
import { execSync } from "child_process";

const ROOT = process.cwd();
const OUT = join(ROOT, "out");
const PUBLIC_HTML = join(ROOT, "public_html");
const ZIP = join(ROOT, "public_html.zip");
const HTACCESS = join(ROOT, "deploy", "htaccess");
const ZIP_PS1 = join(ROOT, "scripts", "zip-public-html.ps1");

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(OUT))) {
  console.error("Missing out/ — run `next build` first.");
  process.exit(1);
}

await rm(PUBLIC_HTML, { recursive: true, force: true });
await rm(ZIP, { force: true });
await mkdir(PUBLIC_HTML, { recursive: true });

await cp(OUT, PUBLIC_HTML, { recursive: true });
await cp(HTACCESS, join(PUBLIC_HTML, ".htaccess"));

if (process.platform === "win32") {
  execSync(`powershell -NoProfile -ExecutionPolicy Bypass -File "${ZIP_PS1}"`, {
    stdio: "inherit",
  });
} else {
  execSync(`cd "${ROOT}" && zip -r -q public_html.zip public_html`, {
    stdio: "inherit",
  });
}

console.log("Created public_html/ and public_html.zip");
