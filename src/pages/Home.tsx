import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Journey from '../components/Journey'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import { useTitle } from '../useTitle'

export default function Home() {
  useTitle('Dylan Khor | Software Developer')

  return (
    <>
      <Hero />
      <Journey />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}
