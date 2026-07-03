function Message({ message, currentUser }) {
  const isMine = message.uid === currentUser.uid;

  return (
    <div className={isMine ? "my-message" : "other-message"}>
      <img src={message.photoURL} alt={message.name} />

      <div>
        <strong>{message.name}</strong>
        <p>{message.text}</p>
      </div>
    </div>
  );
}

export default Message;