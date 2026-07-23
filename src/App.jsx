import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Toolkit from './components/Toolkit'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="overflow-x-hidden max-w-[100vw]">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Toolkit />
      <Contact />
    </div>
  )
}
