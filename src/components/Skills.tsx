const skills: { category: string; items: string[] }[] = [
  {
    category: "Language",
    items: ["JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    items: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Tools",
    items: ["Vite", "npm", "pnpm", "Git", "GitHub"],
  },
  {
    category: "State Management",
    items: ["Zustand"],
  },
  {
    category: "Environment",
    items: ["Docker", "WSL", "VS Code"],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-4xl space-y-8 px-6 py-20"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium tracking-widest text-violet-500">
          SKILLS
        </p>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          기술 스택
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((skill) => (
          <article
            key={skill.category}
            className="rounded-xl border border-gray-200 p-5 dark:border-gray-700"
          >
            <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
              {skill.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
