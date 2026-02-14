export const metadata = {
  title: "Infirmary | School of Scholars",
  description:
    "On-campus infirmary and health support services for students and staff at School of Scholars.",
};

export default function InfirmaryPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-infirmary-hero.jpg"
              alt="Infirmary at School of Scholars"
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
                Infirmary
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          The school infirmary provides basic medical care, first aid and short–term
          rest facilities for students who are unwell during school hours. Trained
          staff monitor students and contact parents whenever additional care is
          required.
        </p>
        <p className="mt-4 text-slate-700">
          Regular health awareness programmes and checks help promote a healthy
          lifestyle, hygiene habits and overall well–being for the entire school
          community.
        </p>
      </main>
    </div>
  );
}

