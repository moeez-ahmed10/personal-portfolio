function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git"];
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>

      <ul className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <li
            key={skill}
            className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100 font-medium"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;