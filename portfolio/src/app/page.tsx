export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-zinc-100">
      <section className="w-full max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium tracking-widest text-teal-400">
          MOJI / SOFTWARE ENGINEERING
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Portfolio &amp;
          <span className="mt-2 block text-teal-400">
            Project Manager
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
          A full-stack platform for managing software
          projects and showcasing engineering achievements.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[
            "Next.js",
            "React",
            "TypeScript",
            "Django REST",
            "PostgreSQL",
            "Git"
          ].map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-400"
            >
              {technology}
            </span>
          ))}
        </div>

        <p className="mt-12 font-mono text-xs text-zinc-500">
          v0.0.1 — Project Initialization
        </p>
      </section>
    </main>
  );
}
