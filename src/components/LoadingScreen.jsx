import { useEffect, useState } from 'react'

export default function LoadingScreen({ loaded, started, onStart }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const [lines, setLines] = useState([])

  const terminalLines = [
    '> initializing experience...',
    '> loading 3D world...',
    '> compiling shaders...',
    '> AI systems online...',
    '> ready.',
  ]

  useEffect(() => {
    if (!loaded) {
      const interval = setInterval(() => {
        setProgress(p => Math.min(p + Math.random() * 15, 90))
      }, 200)

      // Type out terminal lines
      terminalLines.forEach((line, i) => {
        setTimeout(() => {
          setLines(prev => [...prev, line])
        }, i * 350)
      })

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
      <div className="relative mb-10 md:mb-14">
        <div
          className="text-[160px] md:text-[260px] font-bold leading-none tracking-tighter text-transparent"
          style={{ WebkitTextStroke: '2px rgba(0, 255, 136, 0.15)' }}
        >
          HQ
        </div>
        <div
          className="absolute inset-0 text-[160px] md:text-[260px] font-bold leading-none tracking-tighter text-electric glow-text"
          style={{
            clipPath: `inset(0 ${100 - progress}% 0 0)`,
            transition: 'clip-path 0.3s ease-out',
          }}
        >
          HQ
        </div>
      </div>

      {/* Terminal output */}
      <div className="w-72 md:w-96 mb-6 md:mb-8 text-left">
        {lines.map((line, i) => (
          <p key={i} className={`text-[10px] md:text-xs tracking-wider mb-1 transition-opacity duration-300 ${
            line.includes('ready') ? 'text-electric font-bold' : 'text-muted/60'
          }`}>
            {line}
          </p>
        ))}
      </div>

      <div className="w-72 md:w-96 h-[3px] bg-surface mb-6 overflow-hidden">
        <div
          className="h-full bg-electric transition-all duration-300 ease-out"
          style={{
            width: `${progress}%`,
            boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)',
          }}
        />
      </div>

      <p className="text-xs md:text-sm text-muted tracking-[0.4em] uppercase mb-10 font-bold">
        {loaded ? 'Ready' : 'Loading'}
      </p>

      {loaded && !started && (
        <button
          onClick={onStart}
          className="group relative px-16 py-6 md:py-7 border-2 border-electric text-electric text-base md:text-lg tracking-[0.3em] uppercase cursor-pointer bg-transparent hover:bg-electric hover:text-void transition-all duration-500 font-bold hover:shadow-[0_0_60px_rgba(0,255,136,0.3)] active:scale-95"
        >
          Enter
        </button>
      )}
    </div>
  )
}
