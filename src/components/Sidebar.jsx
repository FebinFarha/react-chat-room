const rooms = [
  "General",
  "Coding",
  "Movies",
  "Sports",
  "Music",
];

function Sidebar({ room, setRoom }) {
  return (
    <div className="sidebar">
      <h3>Chat Rooms</h3>

      {rooms.map((item) => (
        <button
          key={item}
          className={room === item ? "active-room" : ""}
          onClick={() => setRoom(item)}
        >
           {item}
        </button>
      ))}
    </div>
  );
}

export default Sidebar;