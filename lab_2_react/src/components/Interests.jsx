import Section from './Section'

const interests = ['Веб-розробка', 'Кібербезпека', 'Саморозвиток']

function Interests() {
  return (
    <Section title="Інтереси">
      <ol className="list-decimal space-y-1 pl-5 text-slate-600 dark:text-slate-300">
        {interests.map((interest) => (
          <li key={interest}>{interest}</li>
        ))}
      </ol>
    </Section>
  )
}

export default Interests
