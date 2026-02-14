export const metadata = {
  title: "Board of Directors | School of Scholars",
  description:
    "Meet the Board of Directors who provide vision and governance for School of Scholars.",
};

export default function BoardPage() {
  return (
    <div className="bg-slate-50">
      {/* Top image hero */}
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/bod-hero.jpg"
              alt="Board meeting at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/45" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-200">
                Governance
              </p>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Board of Directors
              </h1>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-slate-700">
          The Board of Directors (BOD) of School Of Scholars consists of committed
          professionals from diverse backgrounds who share a passion for education
          and community development. The BOD provides strategic guidance, ensures
          good governance and supports the long–term vision of the school.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Each card: photo + name + position */}
          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-1.jpg"
                alt="Chairperson of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 1</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Chairperson, Board of Directors
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-2.jpg"
                alt="Vice Chairperson of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 2</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Vice Chairperson
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-3.jpg"
                alt="Director of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 3</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Director
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-4.jpg"
                alt="Director of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 4</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Director
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-5.jpg"
                alt="Treasurer of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 5</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Treasurer
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-6.jpg"
                alt="Secretary of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 6</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Secretary
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-7.jpg"
                alt="Board member of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 7</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Board Member
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-40 w-full overflow-hidden bg-slate-200">
              <img
                src="/images/bod-8.jpg"
                alt="Board member of School of Scholars"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-sm font-semibold text-slate-900">Member Name 8</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Board Member
              </p>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}

