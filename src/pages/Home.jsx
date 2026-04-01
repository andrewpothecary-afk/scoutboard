import { useState } from "react";

export default function Home() {
  const [roomInput, setRoomInput] = useState("");

  function generateRoomCode() {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
  }

  function createGame() {
    const room = generateRoomCode();
    window.location.href = `/control?room=${room}`;
  }

  function openDisplay() {
    if (!roomInput) {
      alert("Enter a room code first");
      return;
    }

    window.open(
      `/display?room=${roomInput.toLowerCase()}`,
      "_blank",
      "noopener,noreferrer,width=1200,height=800",
    );
  }

  function openBuzz() {
    if (!roomInput) return;
    window.location.href = `/buzz?room=${roomInput.toLowerCase()}`;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-6">
      <h1 className="text-5xl font-bold mb-8">🎯 Scoutboard</h1>

      {/* CREATE GAME */}
      <button
        onClick={createGame}
        className="bg-blue-600 px-6 py-3 rounded-xl text-xl font-bold mb-6"
      >
        ➕ Create New Game
      </button>
      <div className="text-sm opacity-70 mb-2">Join an existing game</div>
      {/* ROOM INPUT */}
      <input
        placeholder="Enter room code"
        value={roomInput}
        onChange={(e) => setRoomInput(e.target.value)}
        className="px-4 py-2 rounded text-black w-56 text-center font-mono mb-6"
      />

      {/* DISPLAY + BUZZ */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <button
          onClick={openDisplay}
          className="bg-green-600 px-6 py-2 rounded w-48"
        >
          🖥️ Display
        </button>

        <div className="text-xs text-gray-400 text-center max-w-xs">
          Drag the display window to your second screen
        </div>

        <button
          onClick={openBuzz}
          className="bg-red-600 px-6 py-2 rounded w-48"
        >
          📱 Buzz
        </button>
      </div>

      {/* HELP */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={() => (window.location.href = "/help")}
          className="bg-gray-700 px-4 py-2 rounded w-48"
        >
          📘 How to Use
        </button>

        <a
          href="/user-guide.pdf"
          download
          className="bg-gray-700 px-4 py-2 rounded w-48 text-center"
        >
          ⬇️ Download Guide
        </a>
      </div>
    </div>
  );
}
