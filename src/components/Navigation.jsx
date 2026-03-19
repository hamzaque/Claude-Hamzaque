const sections = ['Home', 'Work', 'About', 'Contact']

export default function Navigation({ section, setSection }) {
  return (
    <>
      {/* Logo — always top left */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 md:px-12 py-4 md:py-5">
        <button
          onClick={() => setSection(0)}
          className="font-display font-800 text-lg md:text-xl tracking-tight text-white cursor-pointer bg-transparent border-none hover:text-electric transition-colors py-2 px-1"
        >
          hamza<span className="text-electric">.</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          {sections.map((name, i) => (
            <button
              key={name}
              onClick={() => setSection(i)}
              className={`text-xs tracking-[0.2em] uppercase cursor-pointer bg-transparent border-none transition-all duration-300 py-3 px-5 ${
                section === i
                  ? 'text-electric font-bold'
                  : 'text-muted hover:text-white'
              }`}
            >
              <span className={`mr-1.5 ${section === i ? 'text-electric' : 'text-muted/40'}`}>0{i + 1}</span>
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile bottom nav — thumb-friendly */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}>
        <div className="flex items-center justify-around px-4 py-2 bg-void/80 backdrop-blur-md border-t border-white/5">
          {sections.map((name, i) => (
            <button
              key={name}
              onClick={() => setSection(i)}
              className={`flex flex-col items-center gap-1.5 min-w-[60px] min-h-[48px] justify-center cursor-pointer bg-transparent border-none transition-all duration-300 ${
                section === i ? 'text-electric' : 'text-muted/50 active:text-white'
              }`}
            >
              <div className={`rounded-full transition-all duration-400 ${
                section === i
                  ? 'bg-electric w-6 h-1.5'
                  : 'bg-muted/30 w-1.5 h-1.5'
              }`} />
              <span className={`text-[9px] tracking-[0.15em] uppercase ${
                section === i ? 'font-bold' : ''
              }`}>
                {name}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}
