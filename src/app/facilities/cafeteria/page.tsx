export const metadata = {
  title: "Cafeteria | School of Scholars",
  description:
    "Clean and hygienic cafeteria facility providing nutritious food options for students at School of Scholars.",
};

export default function CafeteriaPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-cafeteria-hero.jpg"
              alt="School cafeteria at School of Scholars"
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
                Cafeteria
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          The cafeteria at SOS offers students a pleasant, clean and hygienic space
          to enjoy healthy snacks and meals. Emphasis is placed on nutrition,
          freshness and food safety so that students can refuel and socialise in a
          comfortable environment.
        </p>
        <p className="mt-4 text-slate-700">
          Age–appropriate menu options and regular monitoring help develop good
          eating habits and support students&apos; physical development.
        </p>
      </main>
    </div>
  );
}

