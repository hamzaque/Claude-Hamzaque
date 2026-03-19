const sections = ['Home', 'Work', 'About', 'Contact']

export default function Navigation({ section, setSection }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-5">
      <button
        onClick={() => setSection(0)}
        className="font-display font-800 text-xl tracking-tight text-white cursor-pointer bg-transparent border-none hover:text-electric transition-colors py-3 px-2"
      >
        hamza<span className="text-electric">.</span>
      </button>

      {/* Desktop nav — bigger hit targets */}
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

      {/* Mobile nav — pill indicators, bigger touch targets */}
      <div className="flex md:hidden items-center gap-2">
        {sections.map((_, i) => (
          <button
            key={i}
            onClick={() => setSection(i)}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer border-none transition-all duration-400 bg-transparent`}
          >
            <div className={`rounded-full transition-all duration-400 ${
              section === i
                ? 'bg-electric w-8 h-2.5'
                : 'bg-muted/30 w-2.5 h-2.5 hover:bg-muted/60'
            }`} />
          </button>
        ))}
      </div>
    </nav>
  )
}
