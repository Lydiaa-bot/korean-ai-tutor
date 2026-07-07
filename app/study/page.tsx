export default function StudyPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <div className="grid grid-cols-12 h-screen">

        {/* 左侧 */}

        <aside className="col-span-2 bg-white border-r p-6">
          <h2 className="text-xl font-bold mb-6">
            📚 Lessons
          </h2>

          <div className="space-y-3">

            <div className="rounded-lg bg-slate-100 p-3">
              Lesson 1
            </div>

            <div className="rounded-lg p-3 hover:bg-slate-100">
              Lesson 2
            </div>

            <div className="rounded-lg p-3 hover:bg-slate-100">
              Lesson 3
            </div>

          </div>
        </aside>

        {/* 中间 */}

        <section className="col-span-7 p-10">

          <div className="rounded-3xl bg-white h-full shadow">

            <div className="p-10">

              <h1 className="text-3xl font-bold">
                PDF Reader
              </h1>

              <p className="mt-6 text-gray-500">
                PDF will appear here.
              </p>

            </div>

          </div>

        </section>

        {/* 右侧 */}

        <aside className="col-span-3 p-8">

          <div className="rounded-3xl bg-white h-full shadow">

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                AI Teacher
              </h2>

              <p className="mt-4 text-gray-500">
                Ask anything...
              </p>

            </div>

          </div>

        </aside>

      </div>

    </main>
  );
}