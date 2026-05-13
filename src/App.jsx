import { useEffect } from 'react'
import './App.scss'

import Hero from './Components/Hero'
import About from './Components/about'
import Shop from './Components/shop'
import Contact from './Components/contact'
import Footer from './Components/footer'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Shop />
      <Contact />
      <Footer />
    </>
  )
}

export default App
