import Link from "next/link";

export const metadata = {
  title: "Special Events | School of Scholars",
  description:
    "Explore our special events including celebrations, festivals, academic exhibitions and cultural programs.",
};

const events = [
  {
    slug: "welcome-and-graduation",
    name: "Welcome And Graduation Program",
    href: "/events/welcome-and-graduation",
  },
  {
    slug: "krishna-janmashtami",
    name: "Krishna Janmashtami Celebration",
    href: "/events/krishna-janmashtami",
  },
  {
    slug: "basant-panchami",
    name: "Basant Panchami & Akshararambha Ceremony",
    href: "/events/basant-panchami",
  },
  {
    slug: "raksha-bandhan",
    name: "Raksha Bandhan Celebration",
    href: "/events/raksha-bandhan",
  },
  {
    slug: "dashain-and-tihar",
    name: "Dashain And Tihar Program",
    href: "/events/dashain-and-tihar",
  },
  {
    slug: "rangoli",
    name: "Rangoli Program",
    href: "/events/rangoli",
  },
  {
    slug: "picnic-and-tour",
    name: "Picnic And Tour",
    href: "/events/picnic-and-tour",
  },
  {
    slug: "winter-event",
    name: "Winter Event",
    href: "/events/winter-event",
  },
  {
    slug: "science-and-math-exhibition",
    name: "Science And Math Exhibition",
    href: "/events/science-and-math-exhibition",
  },
  {
    slug: "food-festival",
    name: "Food Festival",
    href: "/events/food-festival",
  },
];

export default function EventsPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero section */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events-hero.jpg"
              alt="Special Events at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Special Events
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Special Events
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Events list */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Link
              key={event.slug}
              href={event.href}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="h-48 overflow-hidden bg-slate-200">
                <img
                  src={`/images/events/${event.slug}-thumb.jpg`}
                  alt={event.name}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-slate-900 group-hover:text-fuchsia-700">
                  {event.name}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
