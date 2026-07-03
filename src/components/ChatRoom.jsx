import { useEffect, useState } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase";
import Message from "./Message";

function ChatRoom({ room, user }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "rooms", room, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMessages(msgs);
    });

    return unsubscribe;
  }, [room]);

  return (
    <div className="chat-room">
      <h2>{room}</h2>

      <div className="messages">
        {messages.map((message) => (
          <Message
            key={message.id}
            message={message}
            currentUser={user}
          />
        ))}
      </div>
    </div>
  );
}

export default ChatRoom;