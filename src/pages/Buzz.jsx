import { useEffect, useState } from "react";
import { db, ref, set, onValue, runTransaction } from "../firebase";

function getRoomId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("room") || "test";
}

export default function Buzz() {
  const roomId = getRoomId();

  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [hasBuzzed, setHasBuzzed] = useState(false);
  const [claimedTeams, setClaimedTeams] = useState({});
  const [lockedTeams, setLockedTeams] = useState([]);

  // 📱 Unique device ID
  const [deviceId] = useState(() => {
    let id = localStorage.getItem("deviceId");
    if (!id) {
      id = Math.random().toString(36).substring(2, 10);
      localStorage.setItem("deviceId", id);
    }
    return id;
  });

  // 🔁 Load teams
  useEffect(() => {
    const teamsRef = ref(db, `games/${roomId}/teams`);
    return onValue(teamsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setTeams(data);
    });
  }, [roomId]);

  useEffect(() => {
    if (!selectedTeam) return;

    const presenceRef = ref(db, `games/${roomId}/presence/${selectedTeam.id}`);

    // mark as connected
    set(presenceRef, true);

    // clean up on disconnect / refresh
    return () => {
      set(presenceRef, null);
    };
  }, [selectedTeam, roomId]);

  // 🔁 Load claimed teams
  useEffect(() => {
    const claimRef = ref(db, `games/${roomId}/claimedTeams`);
    return onValue(claimRef, (snap) => {
      setClaimedTeams(snap.val() || {});
    });
  }, [roomId]);

  // 🔁 Load locked teams
  useEffect(() => {
    const lockRef = ref(db, `games/${roomId}/lockedTeams`);
    return onValue(lockRef, (snap) => {
      setLockedTeams(snap.val() || []);
    });
  }, [roomId]);

  // 💾 Load saved team
  useEffect(() => {
    const saved = localStorage.getItem(`team-${roomId}`);
    if (saved) setSelectedTeam(JSON.parse(saved));
  }, [roomId]);

  // 🔄 Reset per-round state
  useEffect(() => {
    const buzzRef = ref(db, `games/${roomId}/buzzed`);
    return onValue(buzzRef, (snap) => {
      if (!snap.val()) {
        setHasBuzzed(false);
      }
    });
  }, [roomId]);

  // 🔒 Prevent screen sleep
  useEffect(() => {
    let wakeLock = null;

    const enableWakeLock = async () => {
      try {
        wakeLock = await navigator.wakeLock.request("screen");
      } catch (err) {
        console.log("Wake lock failed:", err);
      }
    };

    enableWakeLock();

    return () => {
      if (wakeLock) wakeLock.release();
    };
  }, []);

  // fallback activity ping
  useEffect(() => {
    const interval = setInterval(() => {
      document.body.dispatchEvent(new Event("touchstart"));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Select team
  const handleSelectTeam = (team) => {
    if (claimedTeams[team.id] && claimedTeams[team.id] !== deviceId) {
      alert("That team is already taken");
      return;
    }

    set(ref(db, `games/${roomId}/claimedTeams/${team.id}`), deviceId);

    setSelectedTeam(team);
    localStorage.setItem(`team-${roomId}`, JSON.stringify(team));
  };

  // 🔴 Buzz logic
  async function buzz() {
    if (!selectedTeam || hasBuzzed) return;

    // 🚫 block locked teams
    if (lockedTeams.includes(selectedTeam.id)) return;

    const buzzRef = ref(db, `games/${roomId}/buzzed`);
    const now = Date.now();

    try {
      const result = await runTransaction(buzzRef, (current) => {
        if (current) return current;

        return {
          id: selectedTeam.id,
          name: selectedTeam.name,
          time: now,
        };
      });

      // ⏱️ log ALL buzzes
      set(ref(db, `games/${roomId}/buzzLog/${now}`), {
        id: selectedTeam.id,
        name: selectedTeam.name,
        time: now,
      });

      setHasBuzzed(true);

      if (result.committed) {
        if (navigator.vibrate) navigator.vibrate(200);
      }
    } catch (err) {
      console.error("Buzz failed:", err);
    }
  }

  // 🎨 Badge
  function RenderBadge({ team }) {
    const colors = team.colors || [team.primary];

    let bg;
    if (colors.length === 1) bg = colors[0];
    if (colors.length === 2) {
      bg = `linear-gradient(135deg, ${colors[0]} 50%, ${colors[1]} 50%)`;
    }
    if (colors.length >= 3) {
      bg = `conic-gradient(${colors.join(",")})`;
    }

    return (
      <div
        className="w-24 h-24 rounded-full border-4"
        style={{
          background: bg,
          borderColor: colors[1] || colors[0],
        }}
      />
    );
  }

  const isLocked = selectedTeam && lockedTeams.includes(selectedTeam.id);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 bg-slate-900 text-white">
      {/* TEAM SELECT */}
      {!selectedTeam && (
        <>
          <h1 className="text-3xl font-bold">Select Your Team</h1>

          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            {teams.map((team) => {
              const isTaken =
                claimedTeams[team.id] && claimedTeams[team.id] !== deviceId;

              return (
                <button
                  key={team.id}
                  onClick={() => handleSelectTeam(team)}
                  disabled={isTaken}
                  className={`p-4 rounded-xl font-bold ${
                    isTaken ? "opacity-40" : ""
                  }`}
                  style={{ background: team.primary || "#3b82f6" }}
                >
                  {team.name}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* BUZZ SCREEN */}
      {selectedTeam && (
        <>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{selectedTeam.name}</h2>

            <div className="mt-4 flex justify-center">
              {selectedTeam.icon ? (
                <img
                  src={selectedTeam.icon}
                  className="w-24 h-24 object-contain"
                />
              ) : (
                <RenderBadge team={selectedTeam} />
              )}
            </div>
          </div>

          {/* 🔒 LOCKED STATE */}
          {isLocked && (
            <div className="text-center text-red-400 font-bold text-lg">
              🔒 Your team is locked out
            </div>
          )}

          <button
            onClick={buzz}
            disabled={hasBuzzed || isLocked}
            className={`w-64 h-64 rounded-full text-4xl font-bold transition ${
              isLocked ? "bg-gray-500" : "bg-red-600 active:scale-95"
            } disabled:opacity-50`}
          >
            {isLocked ? "LOCKED" : "BUZZ"}
          </button>

          <button
            onClick={() => {
              if (selectedTeam) {
                set(
                  ref(db, `games/${roomId}/claimedTeams/${selectedTeam.id}`),
                  null,
                );
              }

              localStorage.removeItem(`team-${roomId}`);
              setSelectedTeam(null);
            }}
            className="text-sm underline"
          >
            Change Team
          </button>
        </>
      )}
    </div>
  );
}
