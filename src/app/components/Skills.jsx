export default function Skills() {
  const skillsList = [
    { icon: "edit_note", label: "Academic Writing" },
    { icon: "psychology", label: "Curriculum Design" },
    { icon: "forum", label: "Public Speaking" },
    { icon: "diversity_3", label: "Community Leading" },
    { icon: "menu_book", label: "Islamic Studies" },
    { icon: "history_edu", label: "Journal Editorial" },
    { icon: "translate", label: "Arabic & English" },
    { icon: "verified", label: "Project Management" },
  ];

  return (
    <section className="py-stack-lg max-w-container-max mx-auto px-margin-mobile md:px-stack-lg">
      <h2 className="font-headline-lg text-headline-lg text-primary mb-stack-md">
        Expertise &amp; Skills
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skillsList.map((skill, index) => (
          <div
            key={index}
            className="p-6 bg-surface-container rounded-lg flex flex-col gap-2 hover:bg-primary/5 transition-colors"
          >
            <span className="material-symbols-outlined text-secondary">
              {skill.icon}
            </span>
            <span className="font-label-md text-primary">{skill.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
