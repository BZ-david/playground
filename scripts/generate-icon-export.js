// generate-icon-export.js

import { readdirSync, writeFileSync } from "fs";
import { basename, dirname, join } from "path";
import { fileURLToPath } from "url";

// These two lines replace __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to your local icons
const dirPath = join(__dirname, "../src/assets/icons");
const outputFile = join(dirPath, "local-icons.ts");

// Filter .tsx files except index.ts or local-icons.ts
const files = readdirSync(dirPath).filter(
  file =>
    file.endsWith(".tsx") &&
    !["index.ts", "local-icons.ts"].includes(file)
);

let imports = "";
let exports = "export {\n";

files.forEach(file => {
  const name = basename(file, ".tsx");
  imports += `import ${name} from "./${name}";\n`;
  exports += `  ${name},\n`;
});

exports += "};\n";

writeFileSync(outputFile, imports + "\n" + exports);
console.log("✅ local-icons.ts generated successfully!");
