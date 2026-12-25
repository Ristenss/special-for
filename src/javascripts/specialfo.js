import '../stylesheets/specialfo-layout.css'
import '../stylesheets/specialfo.css'

const viewport = document.querySelector('.design-viewport')
const canvas = document.querySelector('.design-canvas')

if (viewport && canvas) {
  const designWidth = Number(canvas.style.getPropertyValue('--design-width'))

  function fitLayout() {
    const scale = Math.min(1, viewport.clientWidth / designWidth)
    document.body.style.setProperty('--design-scale', scale)
  }

  fitLayout()
  const observer = new ResizeObserver(fitLayout)
  observer.observe(viewport)
}

const guide = document.querySelector('.guide-menu')
if (guide) {
  const links = [...guide.querySelectorAll('a[href^="#"]')]
  const sections = links.map(link => document.getElementById(link.hash.slice(1)))
  const header = document.querySelector('.site-header')
  let pending = false

  function markSection() {
    pending = false
    const cue = header.getBoundingClientRect().bottom + 56
    let current = 0
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= cue) current = index
    })
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }

  function scheduleMark() {
    if (pending) return
    pending = true
    requestAnimationFrame(markSection)
  }

  markSection()
  window.addEventListener('scroll', scheduleMark, { passive: true })
  window.addEventListener('resize', scheduleMark)
  window.addEventListener('hashchange', scheduleMark)
}
