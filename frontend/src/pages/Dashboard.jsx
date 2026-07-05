import { useState } from "react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [roomName, setRoomName] = useState("");
  const [roomCode, setRoomCode] = useState("");

  async function handleCreateRoom(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/rooms/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomName,
          createdBy: user.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert(data.message + " Room Code: " + data.room.roomCode);
      setRoomName("");
    } catch (error) {
      console.log(error);
      alert("Room create failed");
    }
  }

  async function handleJoinRoom(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/rooms/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomCode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("room", JSON.stringify(data.room));

alert(data.message);

window.location.href = "/editor";
    } catch (error) {
      console.log(error);
      alert("Room join failed");
    }
  }

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <h2>Welcome, {user?.name}</h2>

      <div className="dashboard-cards">
        <div className="dash-card">
          <h2>Create Room</h2>

          <form onSubmit={handleCreateRoom}>
            <input
              type="text"
              placeholder="Enter Room Name"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              required
            />

            <button type="submit">Create Room</button>
          </form>
        </div>

        <div className="dash-card">
          <h2>Join Room</h2>

          <form onSubmit={handleJoinRoom}>
            <input
              type="text"
              placeholder="Enter Room Code"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              required
            />

            <button type="submit">Join Room</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;