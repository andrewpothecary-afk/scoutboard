import { useEffect, useState } from "react";
import { patrols } from "../data/patrols";
import { colourOptions } from "../data/colours";
import { db, ref, set } from "../firebase";
import { onValue, get } from "firebase/database";
import { QRCodeCanvas } from "qrcode.react";

// helper
function getRoomId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("room") || "test";
}

export default function Control() {
  const roomId = getRoomId();

  const [teams, setTeams] = useState([
    { id: 1, name: "Team 1", score: 0, isCustom: false },
    { id: 2, name: "Team 2", score: 0, isCustom: false },
    { id: 3, name: "Team 3", score: 0, isCustom: false },
    { id: 4, name: "Team 4", score: 0, isCustom: false },
  ]);

  const [teamCount, setTeamCount] = useState(4);
  const [roomIdInput, setRoomIdInput] = useState("");
  const [presence, setPresence] = useState({});
  const [openSelector, setOpenSelector] = useState(null);
  const [lockedTeams, setLockedTeams] = useState([]);
  const [buzzed, setBuzzed] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [timerInput, setTimerInput] = useState(10);

  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const buzzSound = new Audio("/buzz.mp3");
  const timeUpSound = new Audio("/timeout.mp3");

  const joinUrl = `${window.location.origin}/buzz?room=${roomId}`;

  // presence
  useEffect(() => {
    const presenceRef = ref(db, `games/${roomId}/presence`);
    return onValue(presenceRef, (snap) => {
      setPresence(snap.val() || {});
    });
  }, [roomId]);

  // timer
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          timeUpSound.play();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  // firebase sync
  useEffect(() => {
    set(ref(db, `games/${roomId}`), {
      teams,
      buzzed,
      lockedTeams,
      timeLeft,
      showQR,
    });
  }, [teams, buzzed, lockedTeams, timeLeft, roomId, showQR]);

  // buzz listener
  useEffect(() => {
    const buzzRef = ref(db, `games/${roomId}/buzzed`);

    return onValue(buzzRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;

      const team = teams.find((t) => t.id === data.id);
      if (!team) return;

      setBuzzed((prev) => {
        if (prev) return prev;
        buzzSound.play();
        return team;
      });
    });
  }, [teams, roomId]);

  useEffect(() => {
    setRoomIdInput(roomId);
  }, [roomId]);

  function updateTeamCount(count) {
    setTeamCount(count);

    setTeams((prev) => {
      const newTeams = [];

      for (let i = 0; i < count; i++) {
        if (prev[i]) newTeams.push(prev[i]);
        else
          newTeams.push({
            id: i + 1,
            name: `Team ${i + 1}`,
            score: 0,
            isCustom: false,
          });
      }

      return newTeams;
    });

    resetBuzz();
  }

  function addScore(id, amount) {
    setTeams(
      teams.map((t) => (t.id === id ? { ...t, score: t.score + amount } : t)),
    );
  }

  function triggerBuzz(id) {
    const team = teams.find((t) => t.id === id);
    if (!team || buzzed || lockedTeams.includes(id)) return;

    set(ref(db, `games/${roomId}/buzzed`), {
      id: team.id,
      name: team.name,
      time: Date.now(),
    });
  }

  function resetBuzz() {
    setBuzzed(null);
    setLockedTeams([]);
    set(ref(db, `games/${roomId}/buzzed`), null);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">Control Panel</h1>

      {/* JOIN */}
      <div className="bg-gray-100 p-3 rounded space-y-2">
        <div className="font-bold">Join Existing Game</div>

        <div className="flex items-center gap-2 max-w-sm">
          <input
            value={roomIdInput}
            onChange={(e) => setRoomIdInput(e.target.value)}
            className="border px-2 py-1 w-32"
          />
          <button
            onClick={() =>
              roomIdInput &&
              (window.location.href = `/control?room=${roomIdInput}`)
            }
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Join
          </button>
        </div>
      </div>

      {/* ROOM */}
      <div className="bg-blue-100 p-3 rounded space-y-2">
        <div className="flex items-center gap-2">
          <div className="text-lg font-mono">{roomId}</div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(roomId);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="px-2 py-1 bg-blue-600 text-white rounded text-xs"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={async () => {
              const snapshot = await get(ref(db, `games/${roomId}`));
              const data = snapshot.val();
              if (!data) return;

              const name = prompt("Template name?");
              if (!name) return;

              await set(ref(db, `templates/${name}`), data);
              alert("Saved!");
            }}
            className="flex items-center gap-2 bg-green-600 text-white px-3 py-2 rounded-md"
          >
            💾 Save
          </button>

          <button
            onClick={async () => {
              const name = prompt("Template name?");
              if (!name) return;

              const snapshot = await get(ref(db, `templates/${name}`));
              const data = snapshot.val();

              if (!data) return alert("Not found");

              await set(ref(db, `games/${roomId}`), data);
            }}
            className="flex items-center gap-2 bg-purple-600 text-white px-3 py-2 rounded-md"
          >
            📂 Load
          </button>

          <button
            onClick={() => {
              window.open(
                `/display?room=${roomId}`,
                "_blank",
                "noopener,noreferrer,width=1200,height=800",
              );
            }}
            className="flex items-center gap-2 bg-green-700 text-white px-3 py-2 rounded-md"
          >
            🖥️ Display
          </button>

          <button
            onClick={() => setShowQR((prev) => !prev)}
            className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-md"
          >
            📱 QR
          </button>
        </div>
      </div>

      {/* TEAM COUNT */}
      <div className="bg-gray-100 p-3 rounded">
        <div className="font-semibold mb-2">Number of Teams</div>
        <div className="flex gap-2 flex-wrap">
          {[2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              onClick={() => updateTeamCount(n)}
              className={`px-3 py-1 rounded ${
                teamCount === n ? "bg-blue-600 text-white" : "bg-gray-300"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* TIMER */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={timerInput}
          onChange={(e) => setTimerInput(Number(e.target.value))}
          className="border px-2 py-1 w-20"
        />
        <button
          onClick={() => {
            setTimeLeft(timerInput);
            setRunning(true);
          }}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Start
        </button>
        <button
          onClick={() => setRunning(false)}
          className="bg-gray-500 text-white px-3 py-1 rounded"
        >
          Stop
        </button>
        <div className="ml-4 text-xl">⏱️ {timeLeft}s</div>
      </div>

      {/* BUZZ STATUS */}
      {buzzed && (
        <div className="bg-yellow-300 text-black p-3 rounded font-bold">
          🔥 {buzzed.name} buzzed first!
        </div>
      )}

      {/* TEAMS */}
      {teams.map((team) => (
        <div key={team.id} className="bg-gray-200 p-3 rounded space-y-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 font-semibold">
              {team.name} — {team.score}
              <span
                className={`w-3 h-3 rounded-full ${
                  presence[team.id] ? "bg-green-500" : "bg-gray-400"
                }`}
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => addScore(team.id, 1)}
                className="bg-green-500 text-white px-2 py-1 rounded"
              >
                +1
              </button>
              <button
                onClick={() => addScore(team.id, -1)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                -1
              </button>
              <button
                onClick={() => triggerBuzz(team.id)}
                disabled={buzzed || lockedTeams.includes(team.id)}
                className={`px-2 py-1 rounded text-white ${
                  buzzed || lockedTeams.includes(team.id)
                    ? "bg-gray-400"
                    : "bg-blue-500"
                }`}
              >
                Buzz
              </button>
            </div>
          </div>

          {/* MODE */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                setTeams(
                  teams.map((t) =>
                    t.id === team.id ? { ...t, isCustom: false } : t,
                  ),
                );
                setOpenSelector(team.id);
              }}
              className={`px-2 py-1 rounded ${
                !team.isCustom ? "bg-blue-500 text-white" : "bg-gray-300"
              }`}
            >
              Patrol
            </button>

            <button
              onClick={() => {
                setTeams(
                  teams.map((t) =>
                    t.id === team.id
                      ? {
                          ...t,
                          isCustom: true,
                          colors: t.colors || ["#00A050"],
                          icon: null,
                        }
                      : t,
                  ),
                );
                setOpenSelector(team.id);
              }}
              className={`px-2 py-1 rounded ${
                team.isCustom ? "bg-blue-500 text-white" : "bg-gray-300"
              }`}
            >
              Custom
            </button>
          </div>

          {/* PATROL SELECTOR */}
          {!team.isCustom && openSelector === team.id && (
            <div className="grid grid-cols-6 gap-2">
              {patrols.map((p) => {
                const taken = teams.some(
                  (t) => t.id !== team.id && t.name === p.name,
                );

                return (
                  <button
                    key={p.name}
                    disabled={taken}
                    onClick={() => {
                      setTeams(
                        teams.map((t) =>
                          t.id === team.id ? { ...t, ...p } : t,
                        ),
                      );
                      setOpenSelector(null);
                    }}
                    className={`flex items-center gap-2 p-1 rounded ${
                      taken ? "opacity-30" : "hover:bg-gray-300"
                    }`}
                  >
                    <img src={p.icon} className="w-6 h-6" />
                    <span className="text-sm">{p.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* CUSTOM SELECTOR */}
          {team.isCustom && openSelector === team.id && (
            <div className="space-y-2">
              <input
                placeholder="Team name"
                value={team.name}
                onChange={(e) =>
                  setTeams(
                    teams.map((t) =>
                      t.id === team.id ? { ...t, name: e.target.value } : t,
                    ),
                  )
                }
                className="border px-2 py-1 w-full"
              />

              <div className="grid grid-cols-6 gap-2">
                {colourOptions.map((c) => {
                  const selected = team.colors?.includes(c);

                  return (
                    <button
                      key={c}
                      onClick={() => {
                        let newColors = team.colors || [];

                        if (selected) {
                          newColors = newColors.filter((x) => x !== c);
                        } else if (newColors.length < 4) {
                          newColors = [...newColors, c];
                        }

                        const primary = newColors[0] || "#3b82f6";

                        setTeams(
                          teams.map((t) =>
                            t.id === team.id
                              ? {
                                  ...t,
                                  colors: newColors,
                                  primary,
                                  secondary: newColors[1] || primary,
                                }
                              : t,
                          ),
                        );
                      }}
                      className={`w-8 h-8 rounded border-2 ${
                        selected ? "border-black scale-110" : "border-gray-300"
                      }`}
                      style={{ background: c }}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* ACTIONS */}
      <div className="flex gap-2">
        <button
          onClick={resetBuzz}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Reset Buzzers
        </button>

        <button
          onClick={() => {
            if (!buzzed) return;
            setLockedTeams([...lockedTeams, buzzed.id]);
            setBuzzed(null);
          }}
          className="bg-orange-500 text-white px-4 py-2 rounded"
        >
          Incorrect Answer
        </button>

        <button
          onClick={() => setShowConfirm(true)}
          className="bg-red-700 text-white px-4 py-2 rounded"
        >
          Reset All
        </button>
      </div>
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded text-black">
            <h2 className="text-xl font-bold mb-4">Reset everything?</h2>

            <div className="flex gap-4 justify-end">
              <button onClick={() => setShowConfirm(false)}>Cancel</button>

              <button
                onClick={() => {
                  setTeams(teams.map((t) => ({ ...t, score: 0 })));
                  setBuzzed(null);
                  setLockedTeams([]);
                  setTimeLeft(0);
                  setRunning(false);
                  setShowConfirm(false);

                  set(ref(db, `games/${roomId}/buzzed`), null);
                }}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
