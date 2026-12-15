import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contacts from './components/Contacts'
import Education from './components/Education'
import Skills from './components/Skills'
import Interests from './components/Interests'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header name="Вероніка Красівська" role='Студентка спеціальності "Кібербезпека"' />
      <div className="mx-auto my-6 grid max-w-5xl gap-6 px-4 md:my-10 md:grid-cols-3">
        <main className="space-y-6 md:col-span-2">
          <About />
          <Experience />
          <Projects />
        </main>
        <aside className="space-y-6">
          <Contacts />
          <Education />
          <Skills />
          <Interests />
        </aside>
      </div>
      <Footer />
    </div>
  )
}

export default App
