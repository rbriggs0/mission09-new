// TeamList.jsx
// Component #3: Receives the full array of teams and maps each one to a TeamCard.
// Keeping the mapping logic here (not in App) keeps App clean and concerns separated.

import TeamCard from "./Teamcard";

function TeamList({ teams }) {
  return (
    <section className="team-list">
      {/* Map each team object to a TeamCard.
          We use tid (team ID) as the key — it's unique in the dataset. */}
      {teams.map((team) => (
        <TeamCard key={team.tid} team={team} />
      ))}
    </section>
  );
}

export default TeamList;