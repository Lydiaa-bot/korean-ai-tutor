import Header from "../components/Header";
import WelcomeCard from "../components/WelcomeCard";
import GoalCard from "../components/GoalCard";
import LessonList from "../components/LessonList";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">

      <Header />

      <div className="mx-auto max-w-6xl p-8">

        <WelcomeCard />

        <div className="mt-8 grid grid-cols-2 gap-8">

          <GoalCard />

          <LessonList />

        </div>

      </div>

    </main>
  );
}