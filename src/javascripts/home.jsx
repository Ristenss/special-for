import React, { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import './home-interactions'
import logo from '../images/specialfo/88a5476fd174dd40.svg'
import workshop from '../images/specialfo/698b1a60ec6397c0.png'
import flowers from '../images/specialfo/27c9600253d661ce.png'
import party from '../images/specialfo/01d5609675c9c451.png'
import dusk from '../images/specialfo/205e8c410525680a.png'
import studio from '../images/specialfo/bd933db1e7d90e12.png'

const flights = [
  [workshop, 60, 35, -11, 0.6, 18, 19],
  [flowers, 19, 62, 13, 1.8, 21, 22],
  [party, 77, 52, -18, 3.0, 19, 17],
  [dusk, 36, 24, 10, 4.2, 22, 16],
  [studio, 53, 65, 16, 5.4, 20, 20],
]

function HomeIntro() {
  const stage = useRef(null)

  useEffect(() => {
    const element = stage.current
    const header = document.querySelector('.home-header')
    const main = document.querySelector('.home-main')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function draw() {
      frame = 0
      const { top, height } = element.getBoundingClientRect()
      const headerHeight = header.getBoundingClientRect().height
      const travel = Math.max(1, height - headerHeight)
      const progress = motion.matches ? 0 : Math.min(1, Math.max(0, -top / travel))
      const stretch = Math.min(1, progress / 0.32)
      const dock = Math.max(0, (progress - 0.45) / 0.55)
      const reveal = motion.matches ? 1 : Math.max(0, Math.min(1, (progress - 0.64) / 0.36))

      element.style.setProperty('--stretch', stretch)
      element.style.setProperty('--dock', dock)
      main.style.setProperty('--section-reveal', reveal)
      element.classList.toggle('intro-docked', progress === 1)
      header.classList.toggle('home-header-pending', !motion.matches && progress < 1)
    }

    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('scroll', requestDraw, { passive: true })
    window.addEventListener('resize', requestDraw)
    motion.addEventListener('change', requestDraw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestDraw)
      window.removeEventListener('resize', requestDraw)
      motion.removeEventListener('change', requestDraw)
      header.classList.remove('home-header-pending')
    }
  }, [])

  return (
    <section className="intro-stage" ref={stage} aria-label="Спешл Фо">
      <div className="intro-panel">
        <div className="intro-photos" aria-hidden="true">
          {flights.map(([src, x, y, angle, delay, duration, width]) => (
            <div className="intro-flight" key={src} style={{
              '--photo-x': x + 'vw',
              '--photo-y': y + 'svh',
              '--photo-angle': angle + 'deg',
              '--photo-delay': delay + 's',
              '--photo-duration': duration + 's',
              '--photo-width': width + 'vw',
            }}>
              <img src={src} alt="" />
            </div>
          ))}
        </div>
        <img className="intro-logo" src={logo} alt="Спешл Фо" />
      </div>
    </section>
  )
}

const container = document.getElementById('home-intro')
if (container) createRoot(container).render(<HomeIntro />)
