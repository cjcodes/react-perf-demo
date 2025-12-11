import fs from "node:fs";

const now = Date.now();

const output = [];

let lastVal = 25;
for (let t = now; t < now + 1000 * 60 * 60 * 12; t += 1000 * 60) {
  output.push({
    t,
    value: lastVal + Math.floor(Math.random() * 40) - 20,
  });
}

fs.writeFileSync("./data.json", JSON.stringify(output));
