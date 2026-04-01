import { useEffect, useState } from "react";
import { db, ref, onValue } from "../firebase";
import { QRCodeCanvas } from "qrcode.react";

export default function Display() {
  function getRoomId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("room") || "test";
  }

  const roomId = getRoomId();

  const [flash, setFlash] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);

  const [data, setData] = useState({
    teams: [],
    buzzed: null,
    lockedTeams: [],
    timeLeft: 0,
  });

  const [showTimer, setShowTimer] = useState(true);

  const joinUrl = `${window.location.origin}/buzz?room=${roomId}`;

  // ⏱️ Timer visibility
  useEffect(() => {
    if (data.timeLeft > 0) {
      setShowTimer(true);
      return;
    }

    if (data.timeLeft === 0) {
      const timeout = setTimeout(() => {
        setShowTimer(false);
      }, 5000);

      return () => clearTimeout(timeout);
    }
  }, [data.timeLeft]);

  // 🔥 Firebase
  useEffect(() => {
    const gameRef = ref(db, `games/${roomId}`);

    const unsubscribe = onValue(gameRef, (snapshot) => {
      const firebaseData = snapshot.val();

      if (firebaseData) {
        setData(firebaseData);
        setShowQRCode(firebaseData.showQR || false);

        if (firebaseData.buzzed) {
          setFlash(true);
          setTimeout(() => setFlash(false), 300);
        }
      }
    });

    return () => unsubscribe();
  }, [roomId]);

  // 🎨 Badge renderer
  function RenderBadge({ team }) {
    const colors = team.colors?.slice(0, 4) || [team.primary || "#3b82f6"];

    let background;

    if (colors.length === 1) {
      background = colors[0];
    }

    if (colors.length === 2) {
      background = `linear-gradient(135deg, ${colors[0]} 50%, ${colors[1]} 50%)`;
    }

    if (colors.length === 3) {
      background = `conic-gradient(
      ${colors[0]} 0deg 120deg,
      ${colors[1]} 120deg 240deg,
      ${colors[2]} 240deg 360deg
    )`;
    }

    if (colors.length === 4) {
      background = `conic-gradient(
      ${colors[0]} 0deg 90deg,
      ${colors[1]} 90deg 180deg,
      ${colors[2]} 180deg 270deg,
      ${colors[3]} 270deg 360deg
    )`;
    }

    return (
      <div
        className="w-full h-full rounded-full border-4"
        style={{
          background,
          borderColor: colors[0],
        }}
      />
    );
  }

  const teamCount = data.teams.length;
  const rowCount = teamCount <= 5 ? teamCount : Math.ceil(teamCount / 2);

  // 🧩 Team card
  function renderTeam(team) {
    const isBuzzed = data.buzzed?.id === team.id;
    const isLocked = data.lockedTeams?.includes(team.id);

    return (
      <div
        className={`h-full min-h-0 p-4 rounded-2xl transition-all duration-300 flex items-center ${
          isBuzzed
            ? "ring-4 ring-yellow-300 shadow-[0_0_50px_rgba(253,224,71,0.9)] animate-pulse z-10"
            : data.buzzed
              ? "opacity-60 scale-95"
              : ""
        } ${isLocked ? "opacity-50 grayscale" : ""}`}
        style={{
          backgroundColor: team.primary + "CC" || "#1f2937",
          border: `3px solid ${team.secondary || "#000"}`,
        }}
      >
        <div className="flex items-center justify-between w-full h-full min-h-0">
          {/* LEFT */}
          <div className="flex items-center gap-6 min-w-0 h-full min-h-0">
            {/* Badge */}
            <div className="h-[80%] aspect-square flex-shrink-0">
              {team.icon ? (
                <img src={team.icon} className="h-full w-full object-contain" />
              ) : (
                <RenderBadge team={team} />
              )}
            </div>

            {/* Name */}
            <div
              className="font-bold truncate flex items-center"
              style={{
                fontSize: "clamp(4rem, 8vh, 10rem)",
                lineHeight: "1.1",
                paddingBottom: "0.1em",
                color: team.text || "#fff",
              }}
            >
              {team.name}
            </div>
          </div>

          {/* Score */}
          <div
            className="font-extrabold flex items-center flex-shrink-0"
            style={{
              fontSize: "clamp(5rem, 10vh, 12rem)",
              lineHeight: "1.1",
              paddingBottom: "0.1em",
              color: team.text || "#fff",
            }}
          >
            {team.score}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`h-screen bg-gradient-to-b from-slate-700 to-slate-900 text-white flex flex-col ${
        flash ? "bg-yellow-200" : ""
      }`}
    >
      {/* QR */}
      {showQRCode && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
          <div className="bg-white p-6 rounded-2xl text-center text-black">
            <h2 className="text-2xl font-bold mb-4">📱 Scan to Buzz</h2>
            <QRCodeCanvas value={joinUrl} size={256} />
            <p className="text-sm mt-4 break-all">{joinUrl}</p>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="text-center py-3 flex-shrink-0">
        <h1 className="text-4xl font-bold">🏆 Leaderboard</h1>

        {showTimer && (
          <div className="text-4xl font-bold mt-1">
            {data.timeLeft > 0 ? (
              <span
                className={
                  data.timeLeft <= 3 ? "text-red-500 animate-pulse" : ""
                }
              >
                ⏱️ {data.timeLeft}s
              </span>
            ) : (
              <span className="text-red-500 animate-pulse">⏰ Time's up!</span>
            )}
          </div>
        )}

        {data.buzzed && (
          <div className="text-2xl text-yellow-400 font-bold animate-pulse mt-1">
            🔥 {data.buzzed.name} buzzed first!
          </div>
        )}
      </div>

      {/* GRID */}
      <div className="w-full px-6 flex-1 flex min-h-0">
        <div
          className={`grid gap-4 w-full h-full ${
            teamCount <= 5 ? "grid-cols-1 max-w-[80%] mx-auto" : "grid-cols-2"
          }`}
          style={{
            gridTemplateRows: `repeat(${rowCount}, minmax(0, 1fr))`,
          }}
        >
          {data.teams.map((team, index) => {
            const isLastOdd = teamCount === 7 && index === 6;

            return (
              <div
                key={team.id}
                className={`min-h-0 ${
                  isLastOdd ? "col-span-2 flex justify-center" : ""
                }`}
              >
                <div
                  className={`min-h-0 ${
                    isLastOdd ? "w-full max-w-[50%] h-full" : "w-full h-full"
                  }`}
                >
                  {renderTeam(team)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
