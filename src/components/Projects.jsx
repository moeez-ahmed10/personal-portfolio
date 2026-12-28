import Button from "./Button";

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Todo List App",
      description: "A simple app to add and remove daily tasks.",
    },
    {
      id: 2,
      name: "Weather Dashboard",
      description: "Shows the weather of a city that the user searches for.",
    },
  ];

  function handleViewProject() {
    alert("Project coming soon!");
  }
  return (
    <section id="projects" className="scroll-mt-20 py-16">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          >
            <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
            <p className="mb-4 text-slate-600 dark:text-slate-300">
              {project.description}
            </p>

            <Button label="View Project" onClick={handleViewProject} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;