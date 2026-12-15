// Спільна обгортка розділу: заголовок + довільний вміст (children)
function Section({ title, children }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-4 border-b-2 border-indigo-500 pb-2 text-lg font-semibold tracking-wide uppercase">{title}</h2>
      {children}
    </section>
  )
}

export default Section
