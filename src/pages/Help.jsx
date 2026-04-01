export default function Help() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-4xl font-bold">📘 Scoutboard – How to Use</h1>

      <section>
        <h2 className="text-2xl font-semibold">1. Start a Game</h2>
        <p>Click “Create New Game” on the homepage.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">2. Set Up Display</h2>
        <p>
          Open the display screen on a TV or projector using the same room code.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">3. Players Join</h2>
        <p>
          Players scan the QR code or enter the room code and select their team.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">4. Buzzing</h2>
        <p>First team wins, others are timed for comparison.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">5. Incorrect Answer</h2>
        <p>
          Click “Incorrect Answer” to lock that team out and allow others to
          buzz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">6. Next Question</h2>
        <p>Click “Reset Buzzers” to start the next round.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Tips</h2>
        <ul className="list-disc ml-6">
          <li>All devices must use the same room code</li>
          <li>Project the QR code for quick joining</li>
          <li>Only use the Control screen to manage the game</li>
        </ul>
      </section>
    </div>
  );
}
