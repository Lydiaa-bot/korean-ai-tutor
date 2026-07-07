export default function LessonList() {
  const lessons = [
    "Lesson 1 - Hangul",
    "Lesson 2 - Greetings",
    "Lesson 3 - Family",
    "Lesson 4 - Numbers",
  ];

  return (
    <div className="rounded-3xl bg-white p-6 shadow-md">
      <h2 className="text-2xl font-bold">
        Recent Lessons
      </h2>

      <div className="mt-6 space-y-3">
        {lessons.map((lesson) => (
          <div
            key={lesson}
            className="rounded-xl border p-4 hover:bg-slate-50"
          >
            📖 {lesson}
          </div>
        ))}
      </div>
    </div>
  );
}