import { writeFile } from "node:fs/promises";
const response = await fetch("https://note.com/nso3_/rss");
const xml = await response.text();
const items = xml.split("<item>").slice(1);
function pick(item, tag) {
  return item.split(`<${tag}>`)[1].split(`</${tag}>`)[0];
}
const notes = items.map(item => ({
  date: new Date(pick(item, "pubDate")).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }),
  title: pick(item, "title"),
  url: pick(item, "link")
}));
await writeFile("data/note.json", JSON.stringify(notes, null, 2));
