// Giorno 15 — bottone solo per demo: forza un crash in render
//
// TODO Step 2: usare in FeedPage dietro un flag

import { useState } from "react";

export function BoomButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("Crash simulato per testare l’Error Boundary");
  }

  return (
    <button type="button" className="feed__refresh" onClick={() => setShouldCrash(true)}>
      Simula crash
    </button>
  );
}
