import Link from "next/link";

export const metadata = {
  title: "Rangoli Program | School of Scholars",
  description:
    "Rangoli program showcasing students' creativity and artistic expression through traditional floor art at School of Scholars.",
};

export default function RangoliPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/rangoli-hero.jpg"
              alt="Rangoli Program at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Rangoli Program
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
                <span className="text-white">Rangoli Program</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            The Rangoli Program encourages students to express their creativity
            through beautiful floor art designs. Using colourful powders, flowers
            and other materials, students create intricate patterns and motifs that
            reflect their artistic skills and cultural appreciation.
          </p>
          <p>
            This activity promotes patience, attention to detail, teamwork and
            artistic expression, while also connecting students with traditional
            decorative arts.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/rangoli-1.jpg"
              alt="Rangoli Program event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/rangoli-2.jpg"
              alt="Rangoli Program event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/rangoli-3.jpg"
              alt="Rangoli Program event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
