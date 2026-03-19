const sections = ['Home', 'Work', 'About', 'Contact']

export default function Navigation({ section, setSection }) {
  return (
    <>
      {/* Logo — always top left */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 md:px-12 py-4 md:py-6">
        <button
          onClick={() => setSection(0)}
          className="font-bold text-xl md:text-2xl tracking-tight text-white cursor-pointer bg-transparent border-none hover:text-electric transition-all duration-300 py-2 px-1 hover:scale-105"
        >
          hamza<span className="text-electric">.</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map((name, i) => (
            <button
              key={name}
              onClick={() => setSection(i)}
              className={`text-sm tracking-[0.2em] uppercase cursor-pointer bg-transparent border-none transition-all duration-400 py-4 px-6 font-bold relative ${
                section === i
                  ? 'text-electric'
                  : 'text-muted hover:text-white'
              }`}
            >
              <span className={`mr-2 ${section === i ? 'text-electric' : 'text-muted/40'}`}>0{i + 1}</span>
              {name}
              {section === i && (
                <div className="absolute bottom-2 left-6 right-6 h-[2px] bg-electric" style={{ boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile bottom nav — thumb-friendly */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}>
        <div className="flex items-center justify-around px-4 py-2 bg-void/90 backdrop-blur-lg border-t border-white/5">
          {sections.map((name, i) => (
            <button
              key={name}
              onClick={() => setSection(i)}
              className={`flex flex-col items-center gap-2 min-w-[64px] min-h-[52px] justify-center cursor-pointer bg-transparent border-none transition-all duration-400 ${
                section === i ? 'text-electric scale-110' : 'text-muted/50 active:text-white'
              }`}
            >
              <div className={`transition-all duration-400 ${
                section === i
                  ? 'bg-electric w-8 h-[3px]'
                  : 'bg-muted/30 w-1.5 h-1.5 rounded-full'
              }`} style={section === i ? { boxShadow: '0 0 12px rgba(0, 255, 136, 0.5)' } : {}} />
              <span className={`text-[10px] tracking-[0.15em] uppercase font-bold`}>
                {name}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}
