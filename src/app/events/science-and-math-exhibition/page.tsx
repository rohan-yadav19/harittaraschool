import Link from "next/link";

export const metadata = {
  title: "Science And Math Exhibition | School of Scholars",
  description:
    "Science and Math Exhibition showcasing students' projects, experiments and innovations at School of Scholars.",
};

export default function ScienceAndMathExhibitionPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/science-and-math-exhibition-hero.jpg"
              alt="Science And Math Exhibition at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Science And Math Exhibition
              </h1>
              <nav className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <span>/</span>
                <Link href="/events" className="hover:text-white">
                  Special Events
                </Link>
                <span>/</span>
                <span className="text-white">Science And Math Exhibition</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            The Science and Math Exhibition provides a platform for students to
            showcase their scientific experiments, mathematical models, and innovative
            projects. This event encourages inquiry-based learning, critical thinking
            and practical application of classroom knowledge.
          </p>
          <p>
            Students present their work to peers, teachers, parents and visitors,
            explaining their findings and demonstrating their understanding of
            scientific and mathematical concepts. This exhibition celebrates
            creativity, problem-solving and academic excellence.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/science-and-math-exhibition-1.jpg"
              alt="Science And Math Exhibition event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/science-and-math-exhibition-2.jpg"
              alt="Science And Math Exhibition event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/science-and-math-exhibition-3.jpg"
              alt="Science And Math Exhibition event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
