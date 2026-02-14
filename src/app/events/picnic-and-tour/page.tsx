import Link from "next/link";

export const metadata = {
  title: "Picnic And Tour | School of Scholars",
  description:
    "Educational picnics and tours providing students with learning experiences outside the classroom at School of Scholars.",
};

export default function PicnicAndTourPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/picnic-and-tour-hero.jpg"
              alt="Picnic And Tour at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Picnic And Tour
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
                <span className="text-white">Picnic And Tour</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            Educational picnics and tours offer students valuable opportunities to
            learn beyond the classroom. These outings combine fun, exploration and
            hands-on learning, helping students discover new places, cultures and
            experiences.
          </p>
          <p>
            Whether visiting historical sites, museums, nature parks or cultural
            centres, these trips enhance students&apos; understanding of the world
            around them while building stronger bonds with classmates and teachers.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/picnic-and-tour-1.jpg"
              alt="Picnic And Tour event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/picnic-and-tour-2.jpg"
              alt="Picnic And Tour event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
