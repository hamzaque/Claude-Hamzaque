import { useEffect, useState } from 'react'

export default function LoadingScreen({ loaded, started, onStart }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!loaded) {
      const interval = setInterval(() => {
        setProgress(p => Math.min(p + Math.random() * 15, 90))
      }, 200)
      return () => clearInterval(interval)
    } else {
      setProgress(100)
    }
  }, [loaded])

  useEffect(() => {
    if (started) {
      const timer = setTimeout(() => setVisible(false), 1400)
      return () => clearTimeout(timer)
    }
  }, [started])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-1200 ${started ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{ background: '#020208' }}
    >
      <div className="relative mb-14">
        <div
          className="text-[140px] md:text-[220px] font-display font-800 leading-none tracking-tighter text-transparent"
          style={{ WebkitTextStroke: '1.5px rgba(139, 92, 246, 0.25)' }}
        >
          HQ
        </div>
        <div
          className="absolute inset-0 text-[140px] md:text-[220px] font-display font-800 leading-none tracking-tighter text-electric"
          style={{
            clipPath: `inset(0 ${100 - progress}% 0 0)`,
            transition: 'clip-path 0.3s ease-out',
          }}
        >
          HQ
        </div>
      </div>

      <div className="w-56 h-[2px] bg-surface mb-5 overflow-hidden">
        <div
          className="h-full bg-electric transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-[11px] text-muted tracking-[0.4em] uppercase mb-10">
        {loaded ? 'Ready to explore' : 'Initializing experience'}
      </p>

      {loaded && !started && (
        <button
          onClick={onStart}
          className="group relative px-12 py-5 border-2 border-electric/40 text-electric text-sm tracking-[0.25em] uppercase cursor-pointer bg-transparent hover:border-electric hover:bg-electric/10 transition-all duration-400"
        >
          <span className="relative z-10 font-bold">Enter</span>
        </button>
      )}
    </div>
  )
}
