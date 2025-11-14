import { hexToBytes, xorshift32, rand01 } from "./prngAndHash";

export function EngineRunn(seedHex, rows = 12, dropColumn = 6) {
  const first4 = hexToBytes(seedHex).slice(0, 4);
  const seed =
    (first4[0] << 24) | (first4[1] << 16) | (first4[2] << 8) | first4[3];

  const gen = xorshift32(seed);

  const pegMap = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let p = 0; p < r + 1; p++) {
      const rnd = rand01(gen);
      const bias = Number((0.5 + (rnd - 0.5) * 0.2).toFixed(6));
      row.push({ leftBias: bias });
    }
    pegMap.push(row);
  }

  let pos = 0;
  const path = [];
  const adj = (dropColumn - Math.floor(rows / 2)) * 0.01;

  for (let r = 0; r < rows; r++) {
    const peg = pegMap[r][Math.min(pos, r)];
    const bias = Math.min(1, Math.max(0, peg.leftBias + adj));
    const rnd = rand01(gen);

    if (rnd < bias) path.push("L");
    else {
      path.push("R");
      pos++;
    }
  }

  return { pegMap, path, binIndex: pos };
}
