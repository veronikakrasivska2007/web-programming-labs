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
    <div>
      <Header name="Вероніка Красівська" role='Студентка спеціальності "Кібербезпека"' />
      <main>
        <About />
        <Experience />
        <Projects />
      </main>
      <aside>
        <Contacts />
        <Education />
        <Skills />
        <Interests />
      </aside>
      <Footer />
    </div>
  )
}

export default App
