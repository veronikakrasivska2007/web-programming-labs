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
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </Section>
  )
}

export default Skills
