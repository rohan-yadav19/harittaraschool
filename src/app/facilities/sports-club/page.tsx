export const metadata = {
  title: "Sports Club | School of Scholars",
  description:
    "Sports Club at School of Scholars promoting teamwork, discipline and physical fitness.",
};

export default function SportsClubPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-sports-club-hero.jpg"
              alt="Students playing sports at School of Scholars"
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
                Sports Club
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          School Of Scholars strongly emphasises the value of teamwork, fair play and
          healthy competition. Through sports like football, volleyball, cricket,
          table tennis and athletics, students learn to support one another and work
          towards shared goals.
        </p>
        <p className="mt-4 text-slate-700">
          Regular practice sessions, coaching and inter–house competitions help
          students develop stamina, coordination and confidence. Activities such as
          chess and other indoor games are also encouraged to build strategic
          thinking and concentration.
        </p>
      </main>
    </div>
  );
}

