// Спільна обгортка розділу: заголовок + довільний вміст (children)
function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default Section
