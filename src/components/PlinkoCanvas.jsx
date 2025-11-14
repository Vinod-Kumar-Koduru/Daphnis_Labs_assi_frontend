import React, { useEffect, useRef } from "react";
import { EngineRunn } from "../utils/engine";

export default function PlinkoCanvas({ combinedSeedHex, dropColumn }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!combinedSeedHex) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 450;
    canvas.height = 600;

    const { path, binIndex } = EngineRunn(combinedSeedHex, 12, dropColumn);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let r = 0; r < 12; r++) {
      for (let p = 0; p < r + 1; p++) {
        const x = 225 - r * 14 + p * 28;
        const y = 50 + r * 40;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#cccc";
        ctx.fill();
      }
    }

    let x = 225;
    let y = 20;

    path.forEach((move, r) => {
      x += move === "L" ? -14 : 14;
      y += 40;

      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "gold";
      ctx.fill();
    });

    ctx.fillStyle = "white";
    ctx.fillText("Bin: " + binIndex, 10, 20);
  }, [combinedSeedHex, dropColumn]);

  return <canvas ref={canvasRef} className="board" />;
}
