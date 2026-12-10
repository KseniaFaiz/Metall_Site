import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function expand(text) {
  return text.replace(/<!-- INCLUDE:(.+?) -->/g, (_, rel) => {
    const file = path.join(root, rel.trim());
    const inner = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").replace(/\n$/, "");
    return expand(inner);
  });
}

const templatePath = path.join(root, "src", "index.template.html");
const template = fs.readFileSync(templatePath, "utf8").replace(/\r\n/g, "\n");
const html = expand(template).replace(/\n/g, "\r\n");
fs.writeFileSync(path.join(root, "index.html"), html, "utf8");
console.log("index.html собран");
