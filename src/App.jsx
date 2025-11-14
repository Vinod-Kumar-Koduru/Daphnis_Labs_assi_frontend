import React, { useState } from "react";
import Controls from "./components/Controls";
import PlinkoCanvas from "./components/PlinkoCanvas";
import { api } from "./utils/api";

export default function App() {
  const [dropColumn, setDropColumn] = useState(6);
  const [bet, setBet] = useState(100);

  const [round, setRound] = useState(null);
  const [combinedSeedHex, setCombinedSeedHex] = useState(null);

  //Commit
  async function commitRound() {
    try {
      const res = await api("/api/rounds/commit", { method: "POST" });
      setRound(res);
      alert("Round created successfully!");
    } catch (err) {
      alert("Commit failed.", { err });
    }
  }

  async function RoundSatrt() {
    if (!round) return alert("Please click COMMIT first.");

    const body = {
      clientSeed: "client-" + Math.random(),
      betCents: bet * 100,
      dropColumn,
    };

    try {
      await api(`/api/rounds/${round.roundId}/start`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      const full = await api(`/api/rounds/${round.roundId}`);
      setCombinedSeedHex(full.combinedSeed);
    } catch (err) {
      console.error(err);
      alert("Start failed.");
    }
  }

  async function revealRound() {
    if (!round) return alert("No round to reveal");

    try {
      const res = await api(`/api/rounds/${round.roundId}/reveal`, {
        method: "POST",
      });

      alert("Server Seed: " + res.serverSeed);
    } catch (err) {
      console.error(err);
      alert("Reveal failed.");
    }
  }

  return (
    <div className="app">
      <h1 className="main-heading">Plinko Game (JavaScript Frontend)</h1>
      <Controls
        dropColumn={dropColumn}
        setDropColumn={setDropColumn}
        bet={bet}
        setBet={setBet}
        onCommit={commitRound}
        onStart={RoundSatrt}
        onReveal={revealRound}
      />

      <PlinkoCanvas combinedSeedHex={combinedSeedHex} dropColumn={dropColumn} />
    </div>
  );
}
