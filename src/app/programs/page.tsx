export const metadata = {
  title: "Programs",
  description: "Pre-primary, Primary, Secondary and Senior Secondary programs.",
};

const programs = [
  {
    title: "Pre-primary",
    description: "Early childhood education focusing on play-based learning, social skills and foundational literacy and numeracy.",
  },
  {
    title: "Primary",
    description: "Grades 1–5 with a balanced curriculum including languages, mathematics, science, social studies and arts.",
  },
  {
    title: "Secondary",
    description: "Grades 6–10 with structured subjects, labs and activities to prepare students for board examinations.",
  },
  {
    title: "Senior Secondary",
    description: "Grades 11–12 with streams in Science, Commerce and Humanities, supported by career guidance.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-800">Programs Offered</h1>
      <p className="mt-2 text-slate-600">
        We offer structured programs from pre-primary to senior secondary.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {programs.map((program) => (
          <div
            key={program.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-slate-800">{program.title}</h2>
            <p className="mt-3 text-slate-600">{program.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
