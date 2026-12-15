import { useEffect, useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contacts from './components/Contacts'
import Education from './components/Education'
import Skills from './components/Skills'
import Interests from './components/Interests'
import Reviews from './components/Reviews'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

// День: з 07:00 до 21:00
function getThemeByTime() {
  const hour = new Date().getHours()
  return hour >= 7 && hour < 21 ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState('light')

  // Під час завантаження обираємо тему за поточним часом
  // і раз на хвилину перевіряємо, чи не настав час її змінити
  useEffect(() => {
    let timeTheme = getThemeByTime()
    setTheme(timeTheme)

    const timer = setInterval(() => {
      if (getThemeByTime() !== timeTheme) {
        timeTheme = getThemeByTime()
        setTheme(timeTheme)
      }
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        <Header
          name="Вероніка Красівська"
          role='Студентка спеціальності "Кібербезпека"'
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <div className="mx-auto my-6 grid max-w-5xl gap-6 px-4 md:my-10 md:grid-cols-3">
          <main className="space-y-6 md:col-span-2">
            <About />
            <Experience />
            <Projects />
            <Reviews />
          </main>
          <aside className="space-y-6">
            <Contacts />
            <Education />
            <Skills />
            <Interests />
          </aside>
        </div>
        <Footer />
        <ContactForm />
      </div>
    </div>
  )
}

export default App
