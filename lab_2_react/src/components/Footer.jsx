import { useEffect, useState } from 'react'

function Footer() {
  const [info, setInfo] = useState([])

  useEffect(() => {
    localStorage.setItem('browser', navigator.userAgent)
    localStorage.setItem('platform', navigator.platform)

    // Object.entries перетворює вміст localStorage на масив пар [ключ, значення]
    setInfo(Object.entries(localStorage))
  }, [])

  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
      <p>&copy; 2026 Вероніка Красівська</p>
      <h2 className="mt-4 font-semibold">Дані з localStorage</h2>
      {info.map(([key, value]) => (
        <p key={key} className="break-words">
          {key}: {value}
        </p>
      ))}
    </footer>
  )
}

export default Footer
