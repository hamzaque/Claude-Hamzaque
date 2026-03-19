const sections = ['Home', 'Work', 'About', 'Contact']

export default function Navigation({ section, setSection }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6">
      <button
        onClick={() => setSection(0)}
        className="font-display font-700 text-lg tracking-tight text-white cursor-pointer bg-transparent border-none hover:text-accent transition-colors"
      >
        hamza<span className="text-accent">.</span>
      </button>

      <div className="hidden md:flex items-center gap-8">
        {sections.map((name, i) => (
          <button
            key={name}
            onClick={() => setSection(i)}
            className={`font-mono text-xs tracking-[0.15em] uppercase cursor-pointer bg-transparent border-none transition-colors duration-300 ${
              section === i ? 'text-accent' : 'text-muted hover:text-light'
            }`}
          >
            <span className="text-accent/50 mr-1">0{i + 1}</span>
            {name}
          </button>
        ))}
      </div>

      <div className="flex md:hidden items-center gap-1">
        {sections.map((_, i) => (
          <button
            key={i}
            onClick={() => setSection(i)}
            className={`w-2 h-2 rounded-full cursor-pointer border-none transition-all duration-300 ${
              section === i ? 'bg-accent w-6' : 'bg-muted/30'
            }`}
          />
        ))}
      </div>
    </nav>
  )
}
