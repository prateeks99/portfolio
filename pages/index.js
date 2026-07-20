import { useEffect, useState } from 'react'
import Head from 'next/head'
import { basePath } from '../lib/basePath'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import useReveal from '../hooks/useReveal'

export default function Home() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') || 'light'
    setTheme(current)
  }, [])

  useReveal()

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.setAttribute('data-theme', next)
      try {
        localStorage.setItem('theme', next)
      } catch (e) {
        // ignore
      }
      return next
    })
  }

  return (
    <>
      <Head>
        <title>Prateek Saxena</title>
        <meta
          name="description"
          content="Prateek Saxena — Software Engineer building AI-native database systems."
        />
        <link rel="icon" href={`${basePath}/icon.ico`} />
      </Head>

      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  )
}
