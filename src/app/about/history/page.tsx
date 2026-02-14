export const metadata = {
  title: "Our History | School of Scholars",
  description:
    "Discover the founding story and growth of School of Scholars in Lahan.",
};

export default function HistoryPage() {
  return (
    <div className="bg-slate-50">
      {/* Top image hero */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/history-hero.jpg"
              alt="Old photo of School of Scholars campus"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Foundation
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Our History
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          School Of Scholars (SOS) was founded in Lahan with a clear purpose – to
          offer a modern, value-based education system that responds to the needs of
          the community. After observing that many children had limited access to
          learner-centred schooling, a group of dedicated educators and professionals
          came together to create a school that would set new benchmarks in quality
          education.
        </p>
        <p className="mt-4 text-slate-700">
          Over the years, SOS has grown steadily – expanding its facilities,
          programmes and faculty while remaining firmly rooted in its founding
          values. Today, the school is recognised for its vibrant campus life,
          supportive environment and consistent academic performance.
        </p>
      </main>
    </div>
  );
}

