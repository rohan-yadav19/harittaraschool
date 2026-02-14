export const metadata = {
  title: "About SOS | School of Scholars",
  description:
    "Learn more about School of Scholars – our campus, vision and mission, and the leadership team including the Executive Director and Principal.",
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      {/* Hero / Playground + About SOS – keep only school intro here */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:py-16 lg:px-8">
          <div className="w-full overflow-hidden rounded-xl shadow-sm lg:w-1/2">
            <img
              src="/images/playground.jpg"
              alt="School playground of School of Scholars"
              className="h-64 w-full object-cover sm:h-80 md:h-96"
            />
          </div>

          <div className="w-full lg:w-1/2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-700">
              About SOS
            </p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              About School Of <span className="text-fuchsia-700">Scholars</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
              After extensive research and discussions with various stakeholders on
              improving the quality of education to meet current demands, the
              management team concluded that schools in Lahan were not fully equipped
              to provide the education today&apos;s learners deserve. Consequently,
              School Of Scholars (SOS) was established to fulfil the community&apos;s
              need for a modern, student–centred school.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              SOS believes in a &quot;work together and learn together&quot; approach
              that empowers students to reach their full potential. We are committed
              to nurturing responsible, resilient and self-assured young people, ready
              to shape their futures and contribute positively to their community and
              country.
            </p>
          </div>
        </div>
      </section>

      {/* Main content – keep only school leadership here */}
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* Leadership section – Director & Principal */}
        <section id="leadership" className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-semibold text-slate-900">
            School Leadership – Director &amp; Principal
          </h2>
          <p className="mt-3 text-slate-700">
            The growth and direction of School Of Scholars is guided by a committed
            leadership team that works closely with teachers, parents and the wider
            community to ensure that every student receives the best possible
            educational experience.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* Director */}
            <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="h-64 w-full overflow-hidden bg-slate-200">
                <img
                  src="/images/director.jpg"
                  alt="Executive Director of School of Scholars"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-slate-900">Sudip Raj Kushwaha</h3>
                <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                  Executive Director
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  As Executive Director, Mr. Kushwaha provides strategic vision and
                  leadership to SOS. He is dedicated to building a student-centred
                  school rooted in strong values, academic rigour and meaningful
                  community engagement.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  He firmly believes that education must develop both the mind and the
                  heart, preparing young people to be responsible citizens and
                  compassionate human beings.
                </p>
              </div>
            </article>

            {/* Principal */}
            <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="h-64 w-full overflow-hidden bg-slate-200">
                <img
                  src="/images/principal.jpg"
                  alt="Principal of School of Scholars"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-slate-900">Mr. Binod Karki</h3>
                <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                  Academic Principal
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  Mr. Karki leads the academic programmes of SOS with a focus on
                  nurturing curiosity, critical thinking and strong character in every
                  student. Under his guidance, classrooms are dynamic spaces where
                  participation, inquiry and collaboration are actively encouraged.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  He works closely with teachers and parents to create a warm, caring
                  and disciplined environment in which students feel confident to
                  explore their talents and achieve their goals.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
