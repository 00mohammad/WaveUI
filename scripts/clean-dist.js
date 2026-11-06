import { rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

for (const generatedPath of ["dist/index.html", "dist/assets"]) {
  rmSync(resolve(projectRoot, generatedPath), {
    force: true,
    recursive: true,
  });
}
