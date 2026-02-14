export const metadata = {
  title: "Programs | School of Scholars",
  description:
    "Overview of academic and co-curricular programs offered at School of Scholars.",
};

export default function ProgramsPage() {
  return (
    <div className="bg-slate-50">
      {/* Top image hero */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/programs-hero.jpg"
              alt="Students participating in activities at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/45" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Academics &amp; Activities
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Our Programs
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          School Of Scholars offers age–appropriate academic programmes that blend
          strong classroom teaching with practical learning, projects and
          technology–enabled instruction. Each level is designed to build a solid
          foundation while encouraging creativity, critical thinking and
          collaboration.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Pre-Primary &amp; Primary
            </h2>
            <p className="mt-2 text-sm text-slate-700">
              Play-based and activity-oriented learning that focuses on language,
              numeracy, social skills and creative expression.
            </p>
          </article>
          <article className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Lower Secondary</h2>
            <p className="mt-2 text-sm text-slate-700">
              A broad curriculum that strengthens core subjects while introducing
              science, technology and project-based learning.
            </p>
          </article>
          <article className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Secondary</h2>
            <p className="mt-2 text-sm text-slate-700">
              Rigorous academic preparation supported by guidance, clubs and
              activities that help students explore future pathways.
            </p>
          </article>
        </div>
      </main>
    </div>
  );
}

