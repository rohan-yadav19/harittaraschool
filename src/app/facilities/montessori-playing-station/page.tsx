export const metadata = {
  title: "Montessori Playing Station | School of Scholars",
  description:
    "Dedicated Montessori playing and learning station for early years at School of Scholars.",
};

export default function MontessoriPlayingStationPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-montessori-hero.jpg"
              alt="Montessori playing station at School of Scholars"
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
                Montessori Playing Station
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          The Montessori Playing Station is a colourful, inviting environment where
          our youngest learners explore through purposeful play. Specially designed
          materials and activities support sensory development, coordination and
          independence.
        </p>
        <p className="mt-4 text-slate-700">
          Trained teachers guide children as they work with Montessori apparatus,
          helping them build early language, numeracy and practical life skills in a
          joyful and secure setting.
        </p>
      </main>
    </div>
  );
}

