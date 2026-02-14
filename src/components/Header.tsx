"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About SOS", href: "/about" },
      { label: "History", href: "/about/history" },
      { label: "Philosophy & Values", href: "/about/philosophy" },
      { label: "Board of Directors", href: "/about/bod" },
      { label: "Programs", href: "/about/programs" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
  },
  {
    label: "Facilities",
    href: "/facilities",
    children: [
      { label: "Laboratories", href: "/facilities/laboratories" },
      { label: "Infirmary", href: "/facilities/infirmary" },
      { label: "Cafeteria", href: "/facilities/cafeteria" },
      { label: "Smart Board", href: "/facilities/smart-board" },
      { label: "Transportation", href: "/facilities/transportation" },
      { label: "Montessori Playing Station", href: "/facilities/montessori-playing-station" },
      { label: "Sports Club", href: "/facilities/sports-club" },
      { label: "Music Club", href: "/facilities/music-club" },
      { label: "Dance Club", href: "/facilities/dance-club" },
    ],
  },
  {
    label: "Special Events",
    href: "/events",
    children: [
      { label: "Welcome And Graduation Program", href: "/events/welcome-and-graduation" },
      { label: "Krishna Janmashtami Celebration", href: "/events/krishna-janmashtami" },
      { label: "Basant Panchami & Akshararambha Ceremony", href: "/events/basant-panchami" },
      { label: "Raksha Bandhan Celebration", href: "/events/raksha-bandhan" },
      { label: "Dashain And Tihar Program", href: "/events/dashain-and-tihar" },
      { label: "Rangoli Program", href: "/events/rangoli" },
      { label: "Picnic And Tour", href: "/events/picnic-and-tour" },
      { label: "Winter Event", href: "/events/winter-event" },
      { label: "Science And Math Exhibition", href: "/events/science-and-math-exhibition" },
      { label: "Food Festival", href: "/events/food-festival" },
    ],
  },
  { label: "Admission", href: "/admission" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-slate-800"
        >
          <img
            src="/logo/school-logo.jpeg"
            alt="School Logo"
            className="h-10 w-auto sm:h-12 md:h-14 object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="inline-flex items-center rounded px-3 py-2 text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                  <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                </Link>
                {openDropdown === item.label && (
                  <div className="absolute left-0 top-full min-w-[200px] rounded-md border border-slate-200 bg-white py-1 shadow-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded px-3 py-2 text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded p-2 text-slate-600 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded px-3 py-2 text-slate-700 hover:bg-slate-50"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 mt-1 space-y-1 border-l border-slate-200 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block py-1.5 text-sm text-slate-600 hover:text-slate-900"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
