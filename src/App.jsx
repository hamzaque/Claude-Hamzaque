import { useState, useEffect, useMemo, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Experience from './components/Experience'
import Overlay from './components/Overlay'
import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [started, setStarted] = useState(false)
  const [section, setSection] = useState(0)
  const isMobile = useMemo(() => window.innerWidth < 768, [])

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!started) return
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setSection(s => Math.min(s + 1, 3))
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setSection(s => Math.max(s - 1, 0))
      } else if (e.key >= '1' && e.key <= '4') {
        setSection(parseInt(e.key) - 1)
      }
    }

    let touchStartY = 0
    const handleTouchStart = (e) => { touchStartY = e.touches[0].clientY }
    const handleTouchEnd = (e) => {
      const delta = touchStartY - e.changedTouches[0].clientY
      if (Math.abs(delta) > 50) {
        setSection(s => delta > 0 ? Math.min(s + 1, 3) : Math.max(s - 1, 0))
      }
    }

    let wheelCooldown = false
    const handleWheel = (e) => {
      if (wheelCooldown) return
      wheelCooldown = true
      setTimeout(() => { wheelCooldown = false }, 1200)
      if (e.deltaY > 30) setSection(s => Math.min(s + 1, 3))
      else if (e.deltaY < -30) setSection(s => Math.max(s - 1, 0))
    }

    window.addEventListener('keydown', handleKey)
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd)
    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [started])

  return (
    <>
      <LoadingScreen loaded={loaded} started={started} onStart={() => setStarted(true)} />

      <div className="fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 2, 28], fov: 55, near: 0.1, far: 200 }}
          dpr={isMobile ? [1, 1] : [1, 1.5]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#020208']} />
          <fog attach="fog" args={['#020208', 30, 100]} />
          <Suspense fallback={null}>
            <Experience started={started} section={section} />
          </Suspense>
        </Canvas>
      </div>

      {started && (
        <>
          <Navigation section={section} setSection={setSection} />
          <Overlay section={section} setSection={setSection} />
        </>
      )}
    </>
  )
}
