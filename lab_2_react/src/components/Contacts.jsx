import Section from './Section'

function Contacts() {
  return (
    <Section title="Контакти">
      <address className="space-y-2 text-slate-600 dark:text-slate-300 not-italic">
        <p>
          Email:{' '}
          <a
            href="mailto:veronika.krasivska.kb.2024@lpnu.ua"
            className="break-all text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-2"
          >
            veronika.krasivska.kb.2024@lpnu.ua
          </a>
        </p>
        <p>
          GitHub:{' '}
          <a
            href="https://github.com/veronikakrasivska2007"
            target="_blank"
            rel="noopener"
            className="break-all text-indigo-600 dark:text-indigo-400 hover:underline focus-visible:outline-2"
          >
            veronikakrasivska2007
          </a>
        </p>
      </address>
    </Section>
  )
}

export default Contacts
