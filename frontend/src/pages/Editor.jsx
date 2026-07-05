function Editor() {
  const user = JSON.parse(localStorage.getItem("user"));
  const room = JSON.parse(localStorage.getItem("room"));

  return (
    <div className="editor-container">
      <h1>Collaborative Code Editor</h1>

      <h2>Welcome, {user?.name}</h2>

      <h3>
        Room : {room?.roomName} ({room?.roomCode})
      </h3>

      <textarea
        placeholder="Start typing your code here..."
        rows="20"
        cols="100"
      ></textarea>
    </div>
  );
}

export default Editor;