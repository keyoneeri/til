// Rebuilds the list of notes in README.md from the files in notes/.
const fs = require("node:fs");
const path = require("node:path");

const notesDir = path.join(__dirname, "notes");
const readmePath = path.join(__dirname, "README.md");

const topics = fs
  .readdirSync(notesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

let count = 0;
const sections = [];

for (const topic of topics) {
  const files = fs
    .readdirSync(path.join(notesDir, topic))
    .filter((file) => file.endsWith(".md"))
    .sort();
  if (files.length === 0) continue;

  const lines = files.map((file) => {
    const text = fs.readFileSync(path.join(notesDir, topic, file), "utf8");
    const heading = text.match(/^# (.+)$/m);
    const title = heading ? heading[1].trim() : path.basename(file, ".md");
    const link = ["notes", topic, file].map(encodeURIComponent).join("/");
    return `- [${title}](${link})`;
  });

  count += files.length;
  sections.push(`### ${topic}\n\n${lines.join("\n")}`);
}

const readme = fs.readFileSync(readmePath, "utf8");
const marker = /<!-- index:start -->[\s\S]*<!-- index:end -->/;
if (!marker.test(readme)) {
  console.error("README.md is missing the index:start / index:end markers.");
  process.exit(1);
}

const index = [`**Notes so far: ${count}**`, ...sections].join("\n\n");
fs.writeFileSync(
  readmePath,
  readme.replace(marker, () => `<!-- index:start -->\n${index}\n<!-- index:end -->`)
);
console.log(`Indexed ${count} note(s).`);
