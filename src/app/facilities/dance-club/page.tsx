export const metadata = {
  title: "Dance Club | School of Scholars",
  description:
    "Dance Club at School of Scholars encouraging expression, grace and cultural appreciation.",
};

export default function DanceClubPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-dance-club-hero.jpg"
              alt="Dance club performance at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/35" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Facility
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Dance Club
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          The Dance Club allows students to explore different dance forms while
          building coordination, rhythm and confidence. Performances are a regular
          part of school events and celebrations.
        </p>
        <p className="mt-4 text-slate-700">
          Participation in dance helps students express themselves creatively,
          develop stage presence and appreciate cultural diversity through movement
          and music.
        </p>
      </main>
    </div>
  );
}

