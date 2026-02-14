import Link from "next/link";

export const metadata = {
  title: "Food Festival | School of Scholars",
  description:
    "Food Festival celebrating diverse cuisines and culinary traditions at School of Scholars.",
};

export default function FoodFestivalPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-900">
        <div className="relative mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
          <div className="h-52 w-full overflow-hidden sm:h-64 md:h-80">
            <img
              src="/images/events/food-festival-hero.jpg"
              alt="Food Festival at School of Scholars"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 sm:px-8">
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Food Festival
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
                <span className="text-white">Food Festival</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4 text-slate-700">
          <p>
            The Food Festival is a delightful celebration of diverse cuisines and
            culinary traditions. Students, along with their families, prepare and
            share traditional dishes, snacks and sweets, creating a vibrant and
            flavourful experience for the entire school community.
          </p>
          <p>
            This event promotes cultural exchange, appreciation for different food
            traditions, and the joy of sharing meals together. It also provides
            opportunities for students to learn about nutrition, food preparation and
            the cultural significance of various dishes.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/food-festival-1.jpg"
              alt="Food Festival event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/food-festival-2.jpg"
              alt="Food Festival event"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-lg bg-slate-200">
            <img
              src="/images/events/food-festival-3.jpg"
              alt="Food Festival event"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
