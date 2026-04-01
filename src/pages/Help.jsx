import React from "react";

const BASE_URL = "https://scoutboard-six.vercel.app";

export default function Help() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 space-y-10 leading-relaxed">
      <h1 className="text-4xl font-bold text-center">
        📘 ScoutBoard User Guide (Detailed Version)
      </h1>

      {/* QUICK START */}
      <section>
        <h2 className="text-2xl font-bold mb-2">
          🟢 Quick Start (2-minute setup)
        </h2>
        <ul className="list-disc ml-6 space-y-1">
          <li>Open the Control screen on your laptop</li>
          <li>Set up your teams (names, colours, number of teams)</li>
          <li>Click 🖥️ Display to open the display screen</li>
          <li>Move the display window to your projector or second screen</li>
          <li>Show the QR code and ask players to join</li>
          <li>Start asking questions</li>
        </ul>
      </section>

      {/* SETUP */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          🖥️ Full Setup Guide (Step-by-Step)
        </h2>

        <h3 className="font-semibold">Step 1 — Open the Control Screen</h3>
        <p>Open this link on your main device (laptop recommended):</p>
        <code className="block bg-black p-2 rounded mt-1">
          {BASE_URL}/control?room=your-room
        </code>
        <p className="mt-2">
          👉 This is your control panel — you will run the entire quiz from
          here.
        </p>

        <h3 className="font-semibold mt-4">Step 2 — Set the Number of Teams</h3>
        <p>
          On the Control screen, look for the <strong>“Number of Teams”</strong>{" "}
          section.
        </p>

        <div className="bg-black p-2 rounded w-fit mt-2">2 3 4 5 6 7 8</div>

        <p className="mt-2">👉 Click the number you want</p>

        <p className="mt-2 font-semibold">What happens:</p>
        <ul className="list-disc ml-6">
          <li>The correct number of team cards will appear below</li>
          <li>Each team starts as “Team 1”, “Team 2”, etc.</li>
        </ul>

        <h3 className="font-semibold mt-4">Step 3 — Configure Each Team</h3>

        <p>Each team appears as a card with:</p>
        <ul className="list-disc ml-6">
          <li>Team name</li>
          <li>Score</li>
          <li>Buttons (+1, -1, Buzz)</li>
          <li>Options: Patrol or Custom</li>
        </ul>

        <p className="mt-3 font-semibold">🟦 Option A — Patrol Teams</p>
        <ul className="list-disc ml-6">
          <li>
            Click <strong>Patrol</strong>
          </li>
          <li>A selector opens showing patrols (e.g. Lions, Wolves)</li>
          <li>Click a patrol to assign it</li>
          <li>Each patrol has a predefined name and icon</li>
          <li>Some may include colours</li>
        </ul>
        <p className="ml-6 mt-1">⚠️ You cannot assign the same patrol twice</p>

        <p className="mt-3 font-semibold">🟩 Option B — Custom Teams</p>
        <ul className="list-disc ml-6">
          <li>
            Click <strong>Custom</strong>
          </li>
        </ul>

        <p className="ml-6 mt-2 font-semibold">1. Team Name Input</p>
        <p className="ml-6">Type your own name (e.g. “Red Dragons”)</p>

        <p className="ml-6 mt-2 font-semibold">2. Colour Picker</p>
        <ul className="list-disc ml-10">
          <li>Select up to 4 colours</li>
          <li>Each click adds or removes a colour</li>
          <li>These colours form the team badge</li>
        </ul>

        <p className="mt-2 ml-6 font-semibold">Badge appearance:</p>
        <ul className="list-disc ml-10">
          <li>1 colour → solid circle</li>
          <li>2–4 colours → divided into equal segments</li>
        </ul>

        <h3 className="font-semibold mt-4">Step 4 — Open the Display Screen</h3>

        <p>On the Control screen, click:</p>
        <p className="font-bold ml-4">🖥️ Display</p>

        <p className="mt-2">👉 This opens a new browser window</p>

        <p className="mt-2 font-semibold">What to do next:</p>

        <p className="ml-4 font-semibold">Option A — Two screens (best)</p>
        <ul className="list-disc ml-8">
          <li>Drag the window to your projector or second monitor</li>
        </ul>

        <p className="ml-4 font-semibold mt-2">Option B — Separate device</p>
        <ul className="list-disc ml-8">
          <li>
            Open <code>{BASE_URL}/display?room=your-room</code> on another
            device
          </li>
        </ul>

        <p className="mt-2 font-semibold">Display shows:</p>
        <ul className="list-disc ml-6">
          <li>All teams</li>
          <li>Scores</li>
          <li>Timer</li>
          <li>Buzz results</li>
        </ul>

        <h3 className="font-semibold mt-4">Step 5 — Let Players Join</h3>

        <p>On the Control screen, click:</p>
        <p className="font-bold ml-4">📱 QR</p>

        <p className="mt-2 font-semibold">Players can:</p>

        <p className="ml-4 font-semibold">Option A — Scan QR code</p>
        <p className="ml-6">Opens the buzz page automatically</p>

        <p className="ml-4 font-semibold mt-2">Option B — Open manually</p>
        <code className="block bg-black p-2 rounded ml-6">
          {BASE_URL}/buzz?room=your-room
        </code>

        <h3 className="font-semibold mt-4">Step 6 — Players Select Teams</h3>

        <ul className="list-disc ml-6">
          <li>Open the Buzz page</li>
          <li>Select their team</li>
          <li>Press Buzz</li>
        </ul>

        <p className="mt-2 font-semibold">On Control screen:</p>
        <ul className="list-disc ml-6">
          <li>🟢 Green dot = connected</li>
          <li>⚪ Grey dot = not connected</li>
        </ul>
      </section>

      {/* QUIZ FLOW */}
      <section>
        <h2 className="text-2xl font-bold mb-2">
          🎮 Running a Quiz (Full Flow)
        </h2>

        <p className="font-semibold">Step 1 — Ask a Question</p>
        <p>Read your question aloud. (Optional: start timer)</p>

        <p className="font-semibold mt-2">Step 2 — Teams Buzz</p>
        <p>Players press Buzz</p>

        <ul className="list-disc ml-6">
          <li>First team to buzz wins</li>
          <li>Name appears on display</li>
          <li>Others are blocked</li>
        </ul>

        <p className="font-semibold mt-2">Step 3 — Evaluate Answer</p>

        <p className="font-semibold">✅ Correct</p>
        <ul className="list-disc ml-6">
          <li>Click +1</li>
          <li>Click Reset Buzzers</li>
        </ul>

        <p className="font-semibold">❌ Incorrect</p>
        <ul className="list-disc ml-6">
          <li>Click Incorrect Answer</li>
          <li>Team is locked out</li>
          <li>Others can buzz</li>
        </ul>

        <p className="font-semibold mt-2">Step 4 — Continue</p>
        <p>Repeat until correct or all locked out</p>

        <p className="font-semibold mt-2">Step 5 — Reset</p>
        <p>Click 🔴 Reset Buzzers</p>
      </section>

      {/* BUZZING */}
      <section>
        <h2 className="text-2xl font-bold mb-2">🧠 How Buzzing Works</h2>
        <ul className="list-disc ml-6">
          <li>First buzz wins</li>
          <li>Incorrect answers lock teams out</li>
          <li>Remaining teams continue</li>
          <li>Reset clears everything</li>
        </ul>
      </section>

      {/* CONTROLS */}
      <section>
        <h2 className="text-2xl font-bold mb-2">⚙️ Control Panel Features</h2>

        <ul className="list-disc ml-6">
          <li>🎯 Team Controls (names, patrol/custom, colours)</li>
          <li>📊 Scoring (+1 / -1)</li>
          <li>⏱️ Timer</li>
          <li>💾 Save / Load</li>
          <li>🖥️ Display button</li>
          <li>📱 QR button</li>
        </ul>

        <p className="mt-2 font-semibold">🔴 Reset Buttons</p>
        <ul className="list-disc ml-6">
          <li>Reset Buzzers → new round</li>
          <li>Incorrect Answer → lock team</li>
          <li>Reset All → full reset</li>
        </ul>
      </section>

      {/* PLAYER */}
      <section>
        <h2 className="text-2xl font-bold mb-2">📱 Player Instructions</h2>
        <ul className="list-disc ml-6">
          <li>Open link or scan QR</li>
          <li>Select team</li>
          <li>Press Buzz</li>
        </ul>
      </section>

      {/* TROUBLE */}
      <section>
        <h2 className="text-2xl font-bold mb-2">🚨 Troubleshooting</h2>
        <ul className="list-disc ml-6">
          <li>Check all devices use same room</li>
          <li>Refresh pages</li>
          <li>Ensure team selected</li>
        </ul>
      </section>

      {/* TIPS */}
      <section>
        <h2 className="text-2xl font-bold mb-2">💡 Tips for Leaders</h2>
        <ul className="list-disc ml-6">
          <li>Use 4–6 teams for best pacing</li>
          <li>Assign a dedicated buzzer</li>
          <li>Use timer for fast rounds</li>
          <li>Keep display visible</li>
          <li>Reset between questions</li>
        </ul>
      </section>
    </div>
  );
}
