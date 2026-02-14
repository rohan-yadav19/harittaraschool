export const metadata = {
  title: "Laboratories | School of Scholars",
  description:
    "Modern science, mathematics and computer laboratories that support practical learning at School of Scholars.",
};

export default function LaboratoriesPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero image before content, below navbar */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-laboratories-hero.jpg"
              alt="Science and computer laboratories at School of Scholars"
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
                Laboratories (Science, Math, Computer)
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          SOS laboratories are designed to make learning active and exploratory.
          Well–equipped science labs help students see concepts come alive through
          experiments, demonstrations and projects, while computer labs support
          digital literacy, coding and research skills.
        </p>
        <p className="mt-4 text-slate-700">
          Mathematics activities, models and resources are also integrated into the
          lab environment, enabling students to connect theory with real–world
          applications and develop strong problem–solving abilities.
        </p>
      </main>
    </div>
  );
}

