import '../stylesheets/specialfo-layout.css'
import '../stylesheets/specialfo.css'
import '../stylesheets/specialfo-responsive.css'
import '../stylesheets/specialfo-responsive-home-about.css'
import '../stylesheets/specialfo-responsive-guide.css'

const viewport = document.querySelector('.design-viewport')
const canvas = document.querySelector('.design-canvas')

if (viewport && canvas) {
  const designWidth = Number(canvas.style.getPropertyValue('--design-width'))

  function fitLayout() {
    const scale = window.matchMedia('(max-width: 1199px)').matches ? 1 : Math.min(1, viewport.clientWidth / designWidth)
    document.body.style.setProperty('--design-scale', scale)
  }

  fitLayout()
  const observer = new ResizeObserver(fitLayout)
  observer.observe(viewport)
}

// The desktop contraction ends at the first paragraph, not at the natural logo ratio.
const aboutMark = document.querySelector('.sf-about-lead .sf-stretched-logo')
const aboutFirstParagraph = document.querySelector('.sf-about-lead > .sf-paragraph')
if (aboutMark && aboutFirstParagraph) {
  function alignAboutMark() {
    const markBounds = aboutMark.getBoundingClientRect()
    const paragraphBounds = aboutFirstParagraph.getBoundingClientRect()
    if (!markBounds.height || !aboutMark.offsetHeight) return
    const scale = markBounds.height / aboutMark.offsetHeight
    const target = Math.min(aboutMark.offsetHeight, Math.max(1, (paragraphBounds.bottom - markBounds.top) / scale))
    aboutMark.style.setProperty('--sf-mark-hover-height', target + 'px')
  }
  alignAboutMark()
  const observer = new ResizeObserver(alignAboutMark)
  observer.observe(aboutMark)
  observer.observe(aboutFirstParagraph)
  window.addEventListener('resize', alignAboutMark)
  document.fonts.ready.then(alignAboutMark)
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

// Mobile navigation uses the same destinations as the desktop header.
const headerContent = document.querySelector('.site-header-content')
if (headerContent) {
  const breakpoint = window.matchMedia('(max-width: 1199px)')
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'sf-menu-toggle'
  button.setAttribute('aria-expanded', 'false')
  button.setAttribute('aria-controls', 'sf-mobile-menu')
  button.innerHTML = '<span>Меню</span><span class="sf-menu-icon" aria-hidden="true"></span>'
  const menu = document.createElement('nav')
  menu.id = 'sf-mobile-menu'
  menu.className = 'sf-mobile-menu'
  menu.setAttribute('aria-label', 'Основная навигация')
  const ids = ['2141:8511', '2141:8510', '2141:8509', '2141:8508', '2141:8506', '2141:8507', '2141:8512']
  for (const id of ids) {
    const source = headerContent.querySelector('[data-node-id="' + id + '"]')
    if (!source) continue
    const link = document.createElement('a')
    link.href = source.getAttribute('href')
    link.textContent = source.textContent.trim()
    if (source.hasAttribute('aria-current')) link.setAttribute('aria-current', source.getAttribute('aria-current'))
    if (id === '2141:8512') link.className = 'sf-mobile-search'
    menu.append(link)
  }
  headerContent.append(button, menu)
  const setOpen = open => {
    menu.classList.toggle('is-open', open)
    button.setAttribute('aria-expanded', String(open))
    button.firstElementChild.textContent = open ? 'Закрыть' : 'Меню'
  }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'))
  menu.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false) })
  document.addEventListener('click', event => {
    if (!headerContent.contains(event.target)) setOpen(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false); button.focus()
    }
  })
  breakpoint.addEventListener('change', () => setOpen(false))
}
