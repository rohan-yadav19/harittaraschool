import Link from "next/link";

export const metadata = {
  title: "Facilities | School of Scholars",
  description:
    "Overview of key facilities at School of Scholars, including laboratories, infirmary, cafeteria, smart boards, transportation and clubs.",
};

const facilities = [
  {
    slug: "laboratories",
    name: "Laboratories (Science, Math, Computer)",
    href: "/facilities/laboratories",
    description: "Well-equipped labs that make science, mathematics and computer studies engaging and hands-on.",
  },
  {
    slug: "infirmary",
    name: "Infirmary",
    href: "/facilities/infirmary",
    description: "On-campus infirmary to provide basic medical care and support for students and staff.",
  },
  {
    slug: "cafeteria",
    name: "Cafeteria",
    href: "/facilities/cafeteria",
    description: "Clean and hygienic cafeteria serving nutritious food options for students.",
  },
  {
    slug: "smart-board",
    name: "Smart Board",
    href: "/facilities/smart-board",
    description: "Digital smart boards and audio-visual tools that make classroom learning interactive.",
  },
  {
    slug: "transportation",
    name: "Transportation",
    href: "/facilities/transportation",
    description: "Safe and reliable school transport for students from different areas.",
  },
  {
    slug: "montessori-playing-station",
    name: "Montessori Playing Station",
    href: "/facilities/montessori-playing-station",
    description: "Specially designed play and learning area for early years and Montessori learners.",
  },
  {
    slug: "sports-club",
    name: "Sports Club",
    href: "/facilities/sports-club",
    description: "Structured sports programmes and playgrounds that promote teamwork and fitness.",
  },
  {
    slug: "music-club",
    name: "Music Club",
    href: "/facilities/music-club",
    description: "Music activities and clubs that nurture rhythm, creativity and confidence.",
  },
  {
    slug: "dance-club",
    name: "Dance Club",
    href: "/facilities/dance-club",
    description: "Dance opportunities that encourage expression, coordination and cultural appreciation.",
  },
];

export default function FacilitiesPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero strip with background image similar to reference */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/facilities-hero.jpg"
              alt="Facilities at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Facilities
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                School Facilities
              </h1>
              <p className="mt-3 text-sm text-slate-100 sm:text-base">
                From laboratories and infirmary to clubs and sports, SOS provides a
                complete environment for students&apos; academic and personal growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* List of facilities, similar to the menu + image layout */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[2fr,1.2fr]">
          {/* Left: simple gallery strip placeholder */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-40 overflow-hidden rounded-lg bg-slate-200 sm:h-48">
              <img
                src="/images/facilities-sports.jpg"
                alt="Sports facilities at School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-40 overflow-hidden rounded-lg bg-slate-200 sm:h-48">
              <img
                src="/images/facilities-campus.jpg"
                alt="Campus view at School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-40 overflow-hidden rounded-lg bg-slate-200 sm:h-48">
              <img
                src="/images/facilities-activity.jpg"
                alt="Students participating in activities"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right: vertical list of facilities that navigate to their pages */}
          <aside className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">Facilities</h2>
            <nav className="mt-4 space-y-1 text-sm">
              {facilities.map((facility) => (
                <Link
                  key={facility.slug}
                  href={facility.href}
                  className="block rounded px-3 py-2 text-slate-700 hover:bg-fuchsia-50 hover:text-fuchsia-700"
                >
                  {facility.name}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </main>
    </div>
  );
}
