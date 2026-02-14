import Link from "next/link";

export const metadata = {
  title: "Raksha Bandhan Celebration | School of Scholars",
  description:
    "Raksha Bandhan celebration promoting values of harmony, affection and togetherness at School of Scholars.",
};

export default function RakshaBandhanPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero banner */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/raksha-bandhan-hero.jpg"
              alt="Raksha Bandhan Celebration at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Raksha Bandhan Celebration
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
                <span className="text-white">Raksha Bandhan Celebration</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Event description */}
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            Raksha Bandhan is celebrated with warmth and joy, highlighting the bond
            of love and care between students. Students participate in activities like
            rakhi-making, tying rakhis, and sharing sweets, promoting values of
            harmony, affection, and togetherness within the school community.
          </p>
        </div>

        {/* Image gallery */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/raksha-bandhan-1.jpg"
              alt="Raksha Bandhan Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/raksha-bandhan-2.jpg"
              alt="Raksha Bandhan Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/raksha-bandhan-3.jpg"
              alt="Raksha Bandhan Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/raksha-bandhan-4.jpg"
              alt="Raksha Bandhan Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/raksha-bandhan-5.jpg"
              alt="Raksha Bandhan Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/raksha-bandhan-6.jpg"
              alt="Raksha Bandhan Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
