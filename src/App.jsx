import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChatRoom from "./components/ChatRoom";
import MessageInput from "./components/MessageInput";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [room, setRoom] = useState("General");

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  if (!user) return <Login />;

  return (
    <div className="app-container">
      <Navbar user={user} />

      <div className="main">
        <Sidebar room={room} setRoom={setRoom} />

        <div className="chat-section">
          <ChatRoom room={room} user={user} />
<MessageInput room={room} user={user} />
        </div>
      </div>
    </div>
  );
}

export default App;