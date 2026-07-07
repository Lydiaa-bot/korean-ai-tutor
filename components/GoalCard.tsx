export default function GoalCard() {
  const goals = [
    "📖 Read Lesson 1",
    "🎧 Listen to Audio",
    "📝 Learn 20 Words",
    "✅ Finish Practice",
  ];

  return (
    <div className="rounded-3xl bg-white p-6 shadow-md">
      <h2 className="text-2xl font-bold">
        Today's Goal
      </h2>

      <div className="mt-6 space-y-4">
        {goals.map((goal) => (
          <label
            key={goal}
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="checkbox"
              className="h-5 w-5"
            />
            <span>{goal}</span>
          </label>
        ))}
      </div>
    </div>
  );
}