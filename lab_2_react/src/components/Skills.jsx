import Section from './Section'

const skills = [
  'HTML (базовий рівень)',
  'C# (базовий рівень)',
  'Python (базовий рівень)',
  'Git (основи)',
]

function Skills() {
  return (
    <Section title="Навички">
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700 transition hover:scale-105 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200 dark:hover:bg-indigo-900"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Skills
