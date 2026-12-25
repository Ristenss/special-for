import cassettePhoto from '../images/specialfo/456167c4a31929ea.png'
import flowersPhoto from '../images/specialfo/2b99424df8aff4b5.png'
import zinePhoto from '../images/specialfo/c3c03fafe62900b2.png'
import filmPhoto from '../images/specialfo/86879892058e13f9.png'
import discoPhoto from '../images/specialfo/9276624ae2796674.png'

const articles = [
  {
    title: 'Цветочный джем',
    tags: ['дизайн'],
    text: 'Камерная встреча, где участники создают необычные композиции из цветов и экспериментируют с формами и цветами.',
    photo: flowersPhoto,
  },
  {
    title: 'Клуб кассет',
    tags: ['музыка'],
    text: 'Встреча любителей музыки на кассетах: слушаем любимые записи, обмениваемся находками и историями о них.',
    photo: cassettePhoto,
  },
  {
    title: 'Ночь зинов',
    tags: ['дизайн', 'книги'],
    text: 'Встреча авторов и читателей независимых журналов: знакомимся с новыми изданиями, листаем зины и общаемся с их создателями.',
    photo: zinePhoto,
  },
  {
    title: 'Обмен плёнкой',
    tags: ['маркет', 'музыка'],
    text: 'Небольшой маркет для любителей аналоговой фотографии, где можно найти плёнку, посмотреть камеры и поделиться опытом съёмки.',
    photo: filmPhoto,
  },
  {
    title: 'Тихая дискотека',
    tags: ['музыка', 'вечеринка'],
    text: 'Камерная вечеринка, где каждый танцует в наушниках под музыку, которую выбирает сам.',
    photo: discoPhoto,
  },
]

const reflowedLayout = window.matchMedia('(max-width: 1199px)')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function setupArticleCarousel(section) {
  const title = section.querySelector('[data-carousel-title]')
  const description = section.querySelector('[data-carousel-description]')
  const tags = section.querySelector('[data-carousel-tags]')
  const media = section.querySelector('[data-carousel-media]')
  const photo = media.querySelector('img')
  const indicators = [...section.querySelector('[data-node-id="2141:8695"]').children]
  let current = 0
  let timer
  let visible = false
  let request = 0
  let outgoing

  const loadedPhotos = articles.map(({ photo: src }) => {
    const image = new Image()
    image.src = src
    return image
  })

  function stopTimer() {
    clearTimeout(timer)
  }

  function schedule() {
    stopTimer()
    if (visible && !document.hidden && !reducedMotion.matches) {
      timer = setTimeout(() => select(current + 1), 5000)
    }
  }

  function select(index) {
    const next = (index + articles.length) % articles.length
    const article = articles[next]
    const selection = ++request
    current = next
    stopTimer()

    loadedPhotos[next].decode().catch(() => {}).then(() => {
      if (selection !== request) return
      outgoing?.remove()
      const captions = [title, description, tags]
      captions.forEach(element => element.getAnimations().forEach(animation => animation.cancel()))

      if (!reducedMotion.matches && photo.getAttribute('src') !== article.photo) {
        if (reflowedLayout.matches) {
          const previous = photo.cloneNode(false)
          previous.alt = ''
          previous.setAttribute('aria-hidden', 'true')
          previous.style.zIndex = '1'
          media.append(previous)
          outgoing = previous
          previous.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 360, easing: 'ease-out', fill: 'forwards'
          }).finished.then(() => previous.remove(), () => previous.remove())
        } else {
          const previous = document.createElement('div')
          previous.className = 'article-outgoing'
          previous.setAttribute('aria-hidden', 'true')
          previous.append(...[media, ...captions].map(element => element.cloneNode(true)))
          section.append(previous)
          outgoing = previous

          const [previousPhoto, ...previousCaptions] = previous.children
          previousCaptions.forEach(element => element.animate(
            [{ opacity: 1 }, { opacity: 0 }],
            { duration: 230, easing: 'ease-in', fill: 'forwards' }
          ))
          previousPhoto.animate(
            [{ opacity: 1 }, { opacity: 0 }],
            { duration: 760, easing: 'ease-in-out', fill: 'forwards' }
          ).finished.then(() => previous.remove())
          captions.forEach(element => element.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 460, delay: 170, easing: 'ease-out', fill: 'backwards' }
          ))
        }
      }

      title.textContent = article.title
      description.textContent = article.text
      photo.src = article.photo
      tags.replaceChildren(...article.tags.map(text => {
        const tag = document.createElement('span')
        tag.textContent = text
        return tag
      }))
      indicators.forEach((indicator, position) => {
        indicator.classList.toggle('article-indicator-active', position === next)
        indicator.setAttribute('aria-pressed', String(position === next))
      })
      schedule()
    })
  }

  section.querySelector('[data-carousel-next]').addEventListener('click', () => select(current + 1))
  section.querySelector('[data-carousel-prev]').addEventListener('click', () => select(current - 1))
  document.addEventListener('visibilitychange', schedule)
  reducedMotion.addEventListener('change', schedule)

  indicators.forEach((indicator, position) => {
    indicator.addEventListener('click', () => select(position))
    indicator.classList.toggle('article-indicator-active', position === current)
    indicator.setAttribute('aria-pressed', String(position === current))
  })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  }, { threshold: 0.1 }).observe(section)
}

function setupEventPreviews(list) {
  const preview = document.createElement('img')
  preview.className = 'event-cursor-photo'
  preview.alt = ''
  preview.setAttribute('aria-hidden', 'true')
  document.body.append(preview)

  let frame = 0
  let x = 0
  let y = 0
  let targetX = 0
  let targetY = 0
  let activeRow
  let reveal = 0

  function move() {
    frame = 0
    const speed = reducedMotion.matches ? 1 : 0.17
    x += (targetX - x) * speed
    y += (targetY - y) * speed
    preview.style.setProperty('--preview-x', x + 'px')
    preview.style.setProperty('--preview-y', y + 'px')
    if (Math.abs(x - targetX) + Math.abs(y - targetY) > 0.5) frame = requestAnimationFrame(move)
  }

  function position(clientX, clientY) {
    const width = Math.min(262, innerWidth * 0.42)
    const height = width * 2 / 3
    targetX = clientX + width + 34 < innerWidth ? clientX + 30 : Math.max(12, clientX - width - 30)
    targetY = Math.max(16, Math.min(clientY - height / 2, innerHeight - height - 16))
    if (!frame) frame = requestAnimationFrame(move)
  }

  function show(row, clientX, clientY) {
    const source = row.querySelector('.event-preview-image')
    const switching = activeRow !== row
    if (switching) {
      activeRow = row
      const next = ++reveal
      preview.classList.remove('event-cursor-visible')
      preview.src = source.currentSrc || source.src
      preview.style.setProperty('--preview-angle', source.style.getPropertyValue('--preview-angle'))
      preview.decode().catch(() => {}).then(() => {
        if (next === reveal) preview.classList.add('event-cursor-visible')
      })
    }
    position(clientX, clientY)
    if (switching) {
      cancelAnimationFrame(frame)
      x = targetX
      y = targetY
      move()
    }
  }

  function hide() {
    activeRow = undefined
    reveal++
    preview.classList.remove('event-cursor-visible')
  }

  list.querySelectorAll('.event-preview-row').forEach(row => {
    row.addEventListener('pointermove', event => {
      if (!reflowedLayout.matches && event.pointerType !== 'touch') show(row, event.clientX, event.clientY)
    })
    row.addEventListener('pointerleave', hide)
    row.addEventListener('focus', () => {
      if (reflowedLayout.matches || !row.matches(':focus-visible')) return
      const rect = row.getBoundingClientRect()
      show(row, rect.left + rect.width * 0.53, rect.top + rect.height / 2)
    })
    row.addEventListener('blur', hide)
  })
  window.addEventListener('scroll', hide, { passive: true })
}

const articlesSection = document.getElementById('articles')
const upcoming = document.getElementById('upcoming')
if (articlesSection) setupArticleCarousel(articlesSection)
if (upcoming) setupEventPreviews(upcoming)
