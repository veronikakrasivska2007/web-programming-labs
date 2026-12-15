import Section from './Section'

const duties = [
  'Створення простих HTML-сторінок',
  'Робота зі структурою веб-документів',
  'Використання базових HTML-тегів',
]

function Experience() {
  return (
    <Section title="Досвід роботи">
      <h3 className="font-semibold">Навчальна практика (Frontend основи)</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">2024 – теперішній час</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
        {duties.map((duty) => (
          <li key={duty}>{duty}</li>
        ))}
      </ul>
    </Section>
  )
}

export default Experience
