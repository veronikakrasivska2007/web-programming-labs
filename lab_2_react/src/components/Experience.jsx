import Section from './Section'

const duties = [
  'Створення простих HTML-сторінок',
  'Робота зі структурою веб-документів',
  'Використання базових HTML-тегів',
]

function Experience() {
  return (
    <Section title="Досвід роботи">
      <h3>Навчальна практика (Frontend основи)</h3>
      <p>2024 – теперішній час</p>
      <ul>
        {duties.map((duty) => (
          <li key={duty}>{duty}</li>
        ))}
      </ul>
    </Section>
  )
}

export default Experience
