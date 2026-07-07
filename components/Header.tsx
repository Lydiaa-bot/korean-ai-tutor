import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        <div className="flex items-center gap-8">

          <div className="flex items-center gap-3">
            <span className="text-3xl">🇰🇷</span>
            <h1 className="text-2xl font-bold">
              Haru
            </h1>
          </div>

          <nav className="flex gap-6">

            <Link href="/">Dashboard</Link>

            <Link href="/study">Study</Link>

            <Link href="/library">Library</Link>

            <Link href="/progress">Progress</Link>

          </nav>

        </div>

        <div className="flex items-center gap-4">

          <input
            className="rounded-xl border px-4 py-2"
            placeholder="Search..."
          />

          <div className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center">
            L
          </div>

        </div>

      </div>
    </header>
  );
}