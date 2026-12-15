// name та role - це props: дані, які передає батьківський компонент App
function Header({ name, role }) {
  return (
    <header className="border-b-4 border-indigo-500 bg-slate-900 px-4 py-12 text-center text-white shadow-md">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{name}</h1>
      <p className="mt-3 text-lg text-slate-300">{role}</p>
    </header>
  )
}

export default Header
