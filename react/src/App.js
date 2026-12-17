import { useContext, useEffect, useRef } from 'react'
import { ThemeContext } from './theme'
import Header from './components/Header/Header'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import './App.css'
import 'animate.css/animate.css';

const clickAnimations = new WeakMap()

const animateClick = ({ target }) => {
  const control = target.closest?.('a[href], button:enabled')
  if (!control?.animate) return

  clickAnimations.get(control)?.cancel()
  const animation = control.animate(
    [{ scale: '0.9' }, { scale: '1.035', offset: 0.55 }, { scale: '1' }],
    { duration: 250, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
  clickAnimations.set(control, animation)
}

const App = () => {
  const [{ themeName }] = useContext(ThemeContext)

  const mainRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !mainRef.current) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('section-revealed')
          observer.unobserve(target)
        }
      })
    }, { threshold: 0.12 })

    mainRef.current.querySelectorAll('.section__title, .skills__group').forEach((element) => {
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div id='top' className={`${themeName} app`} onClickCapture={animateClick}>
      <Header />

      <main ref={mainRef}>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  )
}

export default App
