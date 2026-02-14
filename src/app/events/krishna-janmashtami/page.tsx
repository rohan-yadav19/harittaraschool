import Link from "next/link";

export const metadata = {
  title: "Krishna Janmashtami Celebration | School of Scholars",
  description:
    "Krishna Janmashtami celebration with devotional songs, dance performances and traditional Dahi Handi event at School of Scholars.",
};

export default function KrishnaJanmashtamiPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero banner */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/krishna-janmashtami-hero.jpg"
              alt="Krishna Janmashtami Celebration at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Krishna Janmashtami Celebration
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
                <span className="text-white">Krishna Janmashtami Celebration</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Event description */}
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            Krishna Janmashtami is celebrated with great devotion and enthusiasm.
            Students participate in various activities such as devotional songs,
            dance performances, and the traditional Dahi Handi event (Matkaphoor),
            showcasing the festival&apos;s spirit. The celebration fosters cultural
            awareness and brings the school community together in joy and reverence.
          </p>
        </div>

        {/* Image gallery */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/krishna-janmashtami-1.jpg"
              alt="Krishna Janmashtami Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/krishna-janmashtami-2.jpg"
              alt="Krishna Janmashtami Celebration event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
