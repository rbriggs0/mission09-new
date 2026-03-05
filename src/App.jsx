// App.jsx
// Root component. Responsible for:
//   1. Importing the JSON file directly (Vite/CRA both support this natively)
//   2. Passing the teams array down to TeamList
//
// WHY import the JSON instead of fetching it?
//   The assignment says "pull the data from the JSON file rather than building it
//   in a const in the code itself." Importing the file achieves exactly that —
//   the data lives in teams.json, not hardcoded here.
//   If you prefer fetch(), see the commented-out useEffect version below.

import teamsData from "./teams.json";   // Direct JSON import — Vite and CRA support this out of the box
import Header from "./Header";
import TeamList from "./TeamList";
import "./App.css";

function App() {
  // Pull the teams array out of the imported JSON object
  const teams = teamsData.teams;

  return (
    <div className="app">
      {/* Component #1 — Page heading */}
      <Header />

      {/* Component #3 — Grid of all team cards (which renders Component #2 internally) */}
      <main>
        <TeamList teams={teams} />
      </main>
    </div>
  );
}

export default App;


/* ---------------------------------------------------------------
   ALTERNATIVE: fetch from a public URL or /public folder instead
   of a direct import. Uncomment this version and remove the import
   above if your instructor prefers the fetch approach.

import { useState, useEffect } from "react";

function App() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    // teams.json must be placed in the /public folder for this to work
    fetch("/teams.json")
      .then((res) => res.json())
      .then((data) => setTeams(data.teams))
      .catch((err) => console.error("Failed to load teams:", err));
  }, []); // Empty dependency array = run once on mount

  return (
    <div className="app">
      <Header />
      <main>
        <TeamList teams={teams} />
      </main>
    </div>
  );
}
--------------------------------------------------------------- */