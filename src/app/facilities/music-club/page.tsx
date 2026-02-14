export const metadata = {
  title: "Music Club | School of Scholars",
  description:
    "Music Club at School of Scholars encouraging students to explore rhythm, melody and performance.",
};

export default function MusicClubPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-music-club-hero.jpg"
              alt="Music club activities at School of Scholars"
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
                Music Club
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          The Music Club provides students with opportunities to learn instruments,
          practise vocals and perform in groups. Regular rehearsals, school events
          and competitions help young musicians build confidence on stage.
        </p>
        <p className="mt-4 text-slate-700">
          Through music, students develop a sense of rhythm, listening skills and
          creativity, while also learning the value of practice and collaboration.
        </p>
      </main>
    </div>
  );
}

