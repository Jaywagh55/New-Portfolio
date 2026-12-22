import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
for (const file of ["index.html", "_headers", "robots.txt"]) {
  copyFileSync(file, `dist/${file}`);
}
console.log("Static portfolio copied to dist/");
