"use strict";
const fs = require("node:fs");
const path = require("node:path");
function blocks(name) {
  const s = fs.readFileSync(path.join(__dirname,name), "utf8");
  const source = name === "six-input-zero-singleton.md" ? s.split("## Independent")[0] : s;
  return Array.from(source.matchAll(/```js\n([\s\S]*?)\n```/g), x => x[1]);
}
function run(src) {
  const outputs=[];
  const log=(...args)=>outputs.push(args);
  Function("console","notify",src)({log},log);
  return outputs;
}
const a=run(blocks("five-input-overlapping-minimal-blocks.md").at(-1))[0][0];
if (a[2]!==0 || a[3]!==0) throw Error("unresolved overlapping support");
const b=run(blocks("five-input-zero-and-one-singleton.md").join("\n"));
const z=b.at(-1)[0];
if (z.valid!==7968 || z.bad!==0) throw Error("zero-singleton five-input discrepancy");
const c=run(blocks("six-input-zero-singleton.md").join("\n"));
if (c[0][0].labeledCubic!==78613 || c[2].join(",")!=="337,26" || c.at(-1)[0].some(o=>o.left!==0)) throw Error("six-input discrepancy");
console.log("Five- and six-input certificates replayed successfully.");
