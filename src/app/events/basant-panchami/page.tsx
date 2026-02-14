import Link from "next/link";

export const metadata = {
  title: "Basant Panchami & Akshararambha Ceremony | School of Scholars",
  description:
    "Basant Panchami celebration and Akshararambha ceremony marking the beginning of learning journey for young children at School of Scholars.",
};

export default function BasantPanchamiPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero banner */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/basant-panchami-hero.jpg"
              alt="Basant Panchami & Akshararambha Ceremony at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Basant Panchami &amp; Akshararambha Ceremony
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
                <span className="text-white">Basant Panchami &amp; Akshararambha Ceremony</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Event description */}
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            School Of Scholars (SOS) brings devotion and joy to Basant-Panchami
            celebration. Akshararambha is marked as the auspicious event from which
            the journey of learning commences for the little children. The school
            community integrates to pray, offer and distribute prasad in celebration.
          </p>
        </div>

        {/* Image gallery - 5 images in grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-slate-200 sm:col-span-2">
            <img
              src="/images/events/basant-panchami-1.jpg"
              alt="Basant Panchami & Akshararambha Ceremony event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/basant-panchami-2.jpg"
              alt="Basant Panchami & Akshararambha Ceremony event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/basant-panchami-3.jpg"
              alt="Basant Panchami & Akshararambha Ceremony event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/basant-panchami-4.jpg"
              alt="Basant Panchami & Akshararambha Ceremony event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/basant-panchami-5.jpg"
              alt="Basant Panchami & Akshararambha Ceremony event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
