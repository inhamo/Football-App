import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url)));
const expoVersion = pkg.dependencies?.expo ?? "";
if (!expoVersion.includes("54.")) {
  console.error(`Expected Expo SDK 54, found ${expoVersion || "no Expo dependency"}.`);
  process.exit(1);
}
console.log(`Expo SDK check passed: ${expoVersion}`);
