import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Experience from './components/Experience'
import Stack from './components/Stack'
import Projects from './components/Projects'
import Videos from './components/Videos'
import Timeline from './components/Timeline'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BuildDirector from './components/BuildDirector'

export default function App() {
  return (
    <>
      <a
        href="#sobre"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-flow-dim focus:px-4 focus:py-2 focus:text-white focus:outline-none"
      >
        Saltar para conteúdo
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Videos />
        <Experience />
        <Stack />
        <Timeline />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BuildDirector />
    </>
  )
}
