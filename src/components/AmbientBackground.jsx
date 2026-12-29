import { useEffect, useRef } from 'react'

const PARTICLES = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 47 + 9) % 100}%`,
  top: `${(index * 67 + 13) % 100}%`,
  delay: `${(index % 9) * -1.7}s`,
  duration: `${13 + (index % 8) * 2}s`,
  size: `${2 + (index % 3)}px`,
}))

export default function AmbientBackground() {
  const backgroundRef = useRef(null)

  // Scroll-linked parallax: each visual layer moves at a different depth.
  useEffect(() => {
    const element = backgroundRef.current
    if (!element) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      element.style.setProperty('--page-scroll', `${window.scrollY}px`)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={backgroundRef} className="ambient-background" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-orb ambient-orb-a" />
      <div className="ambient-orb ambient-orb-b" />
      <div className="ambient-orb ambient-orb-c" />
      <div className="ambient-beam" />
      <div className="ambient-particles">
        {PARTICLES.map((particle) => (
          <span key={particle.id} style={{
            '--particle-x': particle.left,
            '--particle-y': particle.top,
            '--particle-delay': particle.delay,
            '--particle-duration': particle.duration,
            '--particle-size': particle.size,
          }} />
        ))}
      </div>
    </div>
  )
}
