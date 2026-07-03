import { useState } from "react";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

function MessageInput({ room, user }) {
  const [text, setText] = useState("");

  const sendMessage = async () => {
    if (text.trim() === "") return;

    await addDoc(
      collection(db, "rooms", room, "messages"),
      {
        text,
        name: user.displayName,
        uid: user.uid,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
      }
    );

    setText("");
  };

  return (
    <div className="message-input">
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}

export default MessageInput;