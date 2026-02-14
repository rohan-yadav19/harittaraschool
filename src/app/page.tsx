import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Highlights / Announcements */}
        <section className="mb-16 text-center">
          <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Our Values
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            We believe in integrity, excellence, respect, and lifelong learning.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["Integrity", "Excellence", "Respect", "Learning"].map((value) => (
              <div
                key={value}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-800">{value}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Core value we uphold in everything we do.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick links to main sections */}
        <section className="rounded-xl bg-slate-50 p-8">
          <h2 className="text-xl font-bold text-slate-800">Explore</h2>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
            >
              About Us
            </Link>
            <Link
              href="/programs"
              className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
            >
              Programs
            </Link>
            <Link
              href="/facilities"
              className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
            >
              Facilities
            </Link>
            <Link
              href="/events"
              className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
            >
              Events
            </Link>
            <Link
              href="/admission"
              className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
            >
              Admission Enquiry
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
