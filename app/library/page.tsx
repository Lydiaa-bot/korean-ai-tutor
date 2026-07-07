export default function LibraryPage() {
  const books = [
    {
      title: "Yonsei Korean 1",
      lessons: 10,
      progress: "20%",
    },
    {
      title: "TOPIK Vocabulary",
      lessons: 25,
      progress: "5%",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold">
        📚 My Library
      </h1>

      <p className="mt-3 text-gray-600">
        Manage all your Korean learning materials.
      </p>

      <button className="mt-8 rounded-xl bg-black px-6 py-3 text-white">
        + Upload Book
      </button>

      <div className="mt-10 grid gap-6">
        {books.map((book) => (
          <div
            key={book.title}
            className="rounded-2xl bg-white p-6 shadow"
          >
            <h2 className="text-2xl font-bold">
              📘 {book.title}
            </h2>

            <p className="mt-2 text-gray-500">
              Lessons: {book.lessons}
            </p>

            <p className="text-gray-500">
              Progress: {book.progress}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}