import Link from "next/link";

export default function WelcomeCard() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-md">
      <h2 className="text-3xl font-semibold">
        Welcome back 👋
      </h2>

      <p className="mt-3 text-gray-500">
        Continue your Korean learning journey.
      </p>

      <Link
        href="/study"
        className="mt-8 inline-block rounded-xl bg-black px-6 py-3 text-white transition hover:bg-gray-800"
      >
        Continue Learning →
      </Link>
    </div>
  );
}