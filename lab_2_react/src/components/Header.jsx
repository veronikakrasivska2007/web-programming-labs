// name та role - це props: дані, які передає батьківський компонент App
function Header({ name, role, theme, onToggleTheme }) {
  return (
    <header className="border-b-4 border-indigo-500 bg-slate-900 px-4 py-12 text-center text-white shadow-md">
      <button
        type="button"
        onClick={onToggleTheme}
        className="mb-6 cursor-pointer rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold hover:bg-indigo-500"
      >
        {theme === 'light' ? 'Нічна тема' : 'Денна тема'}
      </button>
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{name}</h1>
      <p className="mt-3 text-lg text-slate-300">{role}</p>
    </header>
  )
}

export default Header
