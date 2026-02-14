export const metadata = {
  title: "Transportation | School of Scholars",
  description:
    "Safe and reliable school transportation facilities for students at School of Scholars.",
};

export default function TransportationPage() {
  return (
    <div className="bg-slate-50">
      {/* Top hero image */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facility-transportation-hero.jpg"
              alt="School buses at School of Scholars"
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
                Transportation
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          SOS operates a fleet of school buses that follow defined routes to ensure
          students reach school and return home safely and on time. Vehicles are
          regularly inspected and maintained, with trained drivers and support staff
          on board.
        </p>
        <p className="mt-4 text-slate-700">
          Safety norms, proper seating and clear communication with parents are
          prioritised so that travel to and from school is comfortable and secure
          for every child.
        </p>
      </main>
    </div>
  );
}

