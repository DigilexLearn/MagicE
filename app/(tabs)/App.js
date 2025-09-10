import React, { useState } from "react";
import ModeSelect from "../../src/screens/ModeSelect";
import MagicELearn from "../../src/screens/MagicELearn";
import MagicEGame from "../../src/screens/MagicEGame";

export default function App() {
  const [screen, setScreen] = useState("mode");

  if (screen === "learn") {
    return <MagicELearn onNext={() => setScreen("game")} onExit={() => setScreen("mode")} />;
  }

  if (screen === "game") {
    return <MagicEGame onExit={() => setScreen("mode")} />;
  }

  // ✅ ye default render hamesha hona chahiye
  return <ModeSelect onSelect={(mode) => setScreen(mode)} />;
}
