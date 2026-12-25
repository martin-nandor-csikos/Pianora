const fs = require("fs");
const regions = fs
  .readFileSync("src/piano.sfz", "utf8")
  .split("<region>")
  .slice(1)
  .filter((x) => x.includes("vL.flac"));
const bank = {};
async function worker() {
  for (let part; (part = regions.pop());) {
    const name = part.match(/sample=samples\/(.*\.flac)/)[1];
    const id = part.match(
      /(?:pitch_keycenter|key)=(\d+)\r?\n\s*(?:loop_start|sample)/,
    )?.[1];
    const r = await fetch(
      "https://raw.githubusercontent.com/freepats/upright-piano-KW/main/samples/" +
        encodeURIComponent(name),
    );
    if (!r.ok || !id) throw Error(name + " " + r.status);
    const data = Buffer.from(await r.arrayBuffer());
    if (data.toString("ascii", 0, 4) !== "fLaC") throw Error(name);
    bank[id] = [
      +part.match(/loop_start=(\d+)/)?.[1] || 0,
      +part.match(/loop_end=(\d+)/)?.[1] || 0,
      data.toString("base64"),
    ];
    console.log(id, name, data.length);
  }
}
Promise.all(Array.from({ length: 5 }, worker)).then(() => {
  if (Object.keys(bank).length !== 30) throw Error("missing");
  fs.writeFileSync(
    "public/piano.js",
    "// FreePats Upright Piano KW (2022-02-21), CC0 1.0\nwindow.pianoSamples=" +
      JSON.stringify(bank),
  );
});
