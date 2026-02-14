import Link from "next/link";

export const metadata = {
  title: "Welcome And Graduation Program | School of Scholars",
  description:
    "Welcome program for new students and graduation ceremony celebrating achievements at School of Scholars.",
};

export default function WelcomeAndGraduationPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero banner with image, title and breadcrumbs */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/welcome-and-graduation-hero.jpg"
              alt="Welcome And Graduation Program at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Welcome And Graduation Program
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
                <span className="text-white">Welcome And Graduation Program</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Event description */}
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            The Welcome Program is designed to warmly introduce new students to the
            School of Scholars community. It includes orientation activities,
            team-building exercises, and opportunities to meet teachers and peers,
            helping new students feel comfortable and excited about their learning
            journey.
          </p>
          <p>
            The Graduation Program celebrates students&apos; achievements as they
            complete important milestones in their education. This special ceremony
            brings together families, teachers and the school community to honour
            students&apos; hard work and progress, fostering pride, belonging, and
            excitement for future learning.
          </p>
        </div>

        {/* Image gallery */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/welcome-and-graduation-1.jpg"
              alt="Welcome and Graduation Program event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/welcome-and-graduation-2.jpg"
              alt="Welcome and Graduation Program event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
