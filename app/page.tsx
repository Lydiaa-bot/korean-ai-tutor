import WelcomeCard from "../components/WelcomeCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-8 py-16">

        <h1 className="text-5xl font-bold">
          Korean AI Tutor 🇰🇷
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Learn Korean with your own materials, powered by AI.
        </p>

        <div className="mt-12">
          <WelcomeCard />
        </div>

      </div>
    </main>
  );
}