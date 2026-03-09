import React from 'react'
import { useScrollReveal } from './hooks/useScrollReveal.js'
import Cursor from './components/Cursor'
import GridBackground from './components/GridBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useScrollReveal()
  return (
    <>
      <Cursor />
      <GridBackground />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
