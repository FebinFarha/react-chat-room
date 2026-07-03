function Navbar({ user }) {
  return (
    <div className="navbar">
      <h2>React Chat</h2>

      <div className="user-info">
        <img src={user.photoURL} alt={user.displayName} />
        <span>{user.displayName}</span>
      </div>
    </div>
  );
}

export default Navbar;