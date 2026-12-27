import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Work />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  )
}
