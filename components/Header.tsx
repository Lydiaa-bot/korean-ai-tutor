export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-8 py-5">

        <div className="flex items-center gap-3">
          <span className="text-3xl">🇰🇷</span>
          <h1 className="text-2xl font-bold">
            Korean AI Tutor
          </h1>
        </div>

        <input
          type="text"
          placeholder="Search lessons..."
          className="w-96 rounded-xl border px-4 py-2"
        />

        <div className="flex items-center gap-4">

          <div className="rounded-full bg-blue-100 px-4 py-2 text-blue-700 font-semibold">
            12%
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
            L
          </div>

        </div>

      </div>
    </header>
  );
}