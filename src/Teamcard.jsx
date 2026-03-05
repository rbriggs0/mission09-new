// TeamCard.jsx
// Component #2: Renders a single team's info as a card.
// Receives one "team" object as a prop and destructures the fields we need.

function TeamCard({ team }) {
    // Destructure only what we display — school, name (mascot), city, state
    const { school, name, city, state, abbrev } = team;
  
    return (
      <div className="team-card">
        {/* Abbreviation badge in top-right corner for quick recognition */}
        <span className="team-abbrev">{abbrev}</span>
  
        <h2 className="team-school">{school}</h2>
  
        {/* Mascot name */}
        <p className="team-mascot">🐾 {name}</p>
  
        {/* Location: city + state */}
        <p className="team-location">📍 {city}, {state}</p>
      </div>
    );
  }
  
  export default TeamCard;