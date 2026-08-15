function Header({ onLogout, currentUser }) {
  return (
    <div className="header">
      <div>
        <h1 className="heading">
          My <span className="highlight">Todo</span> List
        </h1>

        <p className="tagline">
          Stay organized and productive ✨
        </p>
      </div>

      {currentUser && (
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      )}
    </div>
  );
}

export default Header;