// Header.jsx
// Component #1: Displays the page heading and intro text at the top of the site.
// This is a pure presentational component — no props needed, no state.

function Header() {
    return (
      <header className="site-header">
        <div className="header-inner">
          {/* Basketball emoji adds personality without needing image assets */}
          <span className="header-icon">🏀</span>
          <h1>March Madness</h1>
          <p className="header-subtitle">
            NCAA Basketball Teams Directory — browse all colleges competing this season
          </p>
        </div>
      </header>
    );
  }
  
  export default Header;