export const metadata = {
  title: "Contact Us | School of Scholars",
  description:
    "Get in touch with School of Scholars – phone, email, address and enquiry form.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Contact content - no hero image */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr,1.8fr]">
          {/* Left: contact details */}
          <div className="space-y-10">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-fuchsia-700">
                <svg
                  className="h-7 w-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Phone</h2>
                <p className="mt-1.5 text-sm text-slate-700">+977-9842115222</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-fuchsia-700">
                <svg
                  className="h-7 w-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Email</h2>
                <p className="mt-1.5 text-sm text-slate-700">soslead2020@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-fuchsia-700">
                <svg
                  className="h-7 w-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">Address</h2>
                <p className="mt-1.5 text-sm text-slate-700">Lahan-08, Siraha, Nepal</p>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <form className="space-y-6 bg-white">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  className="mt-2 w-full border-0 border-b-2 border-slate-300 bg-transparent px-0 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-fuchsia-700 focus:outline-none"
                  placeholder="Full Name"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  className="mt-2 w-full border-0 border-b-2 border-slate-300 bg-transparent px-0 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-fuchsia-700 focus:outline-none"
                  placeholder="Email Address"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Phone
                </label>
                <input
                  type="tel"
                  className="mt-2 w-full border-0 border-b-2 border-slate-300 bg-transparent px-0 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-fuchsia-700 focus:outline-none"
                  placeholder="Phone"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Address
                </label>
                <input
                  type="text"
                  className="mt-2 w-full border-0 border-b-2 border-slate-300 bg-transparent px-0 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-fuchsia-700 focus:outline-none"
                  placeholder="Address"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Message
              </label>
              <textarea
                className="mt-2 w-full border-0 border-b-2 border-slate-300 bg-transparent px-0 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-fuchsia-700 focus:outline-none"
                rows={4}
                placeholder="Leave a message here..."
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="rounded bg-fuchsia-700 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-fuchsia-800"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

