export const metadata = {
  title: "Philosophy & Values | School of Scholars",
  description:
    "Learn about the educational philosophy and core values that guide School of Scholars.",
};

export default function PhilosophyPage() {
  return (
    <div className="bg-slate-50">
      {/* Top image hero */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/philosophy-hero.jpg"
              alt="Students learning together at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/45" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Philosophy
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Our Educational Philosophy
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          At SOS, we believe that every child is unique and learns best in an
          environment that is safe, caring and intellectually stimulating. Learning
          is not limited to textbooks – it happens in classrooms, playgrounds,
          laboratories, cultural events and everyday interactions.
        </p>
        <p className="mt-4 text-slate-700">
          Our philosophy emphasises respect, integrity, empathy, hard work and
          responsibility. We aim to nurture curious, confident and compassionate
          individuals who are prepared to contribute positively to their families,
          communities and the world.
        </p>
      </main>
    </div>
  );
}

