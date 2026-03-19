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
      const timer = setTimeout(() => setVisible(false), 1200)
      return () => clearTimeout(timer)
    }
  }, [started])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-void transition-opacity duration-1000 ${started ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="relative mb-12">
        <div className="text-[120px] md:text-[180px] font-display font-800 leading-none tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: '1px rgba(167, 139, 250, 0.3)',
          }}
        >
          HQ
        </div>
        <div
          className="absolute inset-0 text-[120px] md:text-[180px] font-display font-800 leading-none tracking-tighter text-accent"
          style={{
            clipPath: `inset(0 ${100 - progress}% 0 0)`,
            transition: 'clip-path 0.3s ease-out',
          }}
        >
          HQ
        </div>
      </div>

      <div className="w-48 h-[1px] bg-surface mb-4 overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="font-mono text-xs text-muted tracking-[0.3em] uppercase mb-8">
        {loaded ? 'Ready' : 'Initializing experience'}
      </p>

      {loaded && !started && (
        <button
          onClick={onStart}
          className="group relative px-8 py-3 border border-accent/30 text-accent font-mono text-sm tracking-[0.2em] uppercase cursor-pointer bg-transparent hover:border-accent/60 transition-all duration-500"
        >
          <span className="relative z-10">Enter</span>
          <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/10 transition-colors duration-500" />
        </button>
      )}
    </div>
  )
}
