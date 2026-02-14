import Link from "next/link";

export const metadata = {
  title: "Dashain And Tihar Program | School of Scholars",
  description:
    "Dashain and Tihar festival celebrations at School of Scholars with cultural activities and traditional observances.",
};

export default function DashainAndTiharPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/dashain-and-tihar-hero.jpg"
              alt="Dashain And Tihar Program at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Dashain And Tihar Program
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
                <span className="text-white">Dashain And Tihar Program</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            Dashain and Tihar are among the most important festivals in Nepal, and
            SOS celebrates them with great enthusiasm. Students participate in
            cultural performances, traditional rituals, and community activities that
            honour these significant occasions.
          </p>
          <p>
            These celebrations help students connect with their cultural heritage,
            understand the values of family, community and gratitude, and create
            lasting memories with their peers and teachers.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/dashain-and-tihar-1.jpg"
              alt="Dashain And Tihar Program event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/dashain-and-tihar-2.jpg"
              alt="Dashain And Tihar Program event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
