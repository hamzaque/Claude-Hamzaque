import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const projects = [
  {
    id: 1,
    title: 'Cognite',
    role: 'Lead Designer',
    description: 'AI/ML applications powering Cognite\'s Digital Twin platform for heavy-asset industries. Shipped models that predict equipment failure before it happens.',
    tags: ['AI/ML', 'Digital Twin', '3D', 'B2B'],
    color: '#00ff88',
    year: '2021–23',
  },
  {
    id: 2,
    title: 'Rolls-Royce',
    role: 'UI Designer',
    description: 'Visual language for digital fleet management — adopted across their entire maritime software suite.',
    tags: ['Maritime', 'Design System', 'B2B'],
    color: '#8b5cf6',
    year: '2018–19',
  },
  {
    id: 3,
    title: 'Jottacloud',
    role: 'First Designer',
    description: 'Shaped the entire product experience across Desktop, Mobile, and Web — Scandinavia\'s leading cloud service.',
    tags: ['B2C', 'Cloud', 'Product'],
    color: '#00d4ff',
    year: '2023–now',
  },
  {
    id: 4,
    title: 'DNB',
    role: 'UX Designer',
    description: 'Digital banking for Norway\'s largest financial group. Rethinking how millions interact with their money.',
    tags: ['Fintech', 'Banking', 'UX'],
    color: '#ff3366',
    year: '2019–20',
  },
  {
    id: 5,
    title: 'Cisco',
    role: 'UI/UX Designer',
    description: 'Enterprise collaboration tools for the next generation of connected workplaces.',
    tags: ['Enterprise', 'SaaS'],
    color: '#8b5cf6',
    year: '2020–21',
  },
  {
    id: 6,
    title: 'Avinor',
    role: 'UX Designer',
    description: 'Digital experiences for Norway\'s airport operator — smoother air travel for millions.',
    tags: ['Aviation', 'B2C', 'Gov'],
    color: '#00d4ff',
    year: '2017–18',
  },
]

const clients = ['Rolls-Royce', 'Cisco', 'DNB', 'Avinor', 'Cognite', 'DNV GL', 'Sector Alarm', 'Jottacloud']

export default function Overlay({ section, setSection }) {
  return (
    <div className="relative z-10">
      <SectionWrapper active={section === 0}>
        <HeroSection active={section === 0} onExplore={() => setSection(1)} />
      </SectionWrapper>
      <SectionWrapper active={section === 1}>
        <WorkSection active={section === 1} />
      </SectionWrapper>
      <SectionWrapper active={section === 2}>
        <AboutSection active={section === 2} />
      </SectionWrapper>
      <SectionWrapper active={section === 3}>
        <ContactSection active={section === 3} />
      </SectionWrapper>
    </div>
  )
}

function SectionWrapper({ active, children }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (active) {
      setVisible(true)
    } else {
      const timer = setTimeout(() => setVisible(false), 800)
      return () => clearTimeout(timer)
    }
  }, [active])

  if (!visible && !active) return null

  return (
    <div
      className="transition-opacity duration-700"
      style={{ opacity: active ? 1 : 0 }}
    >
      {children}
    </div>
  )
}

function HeroSection({ active, onExplore }) {
  const ref = useRef()

  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll('[data-animate]')
    if (active) {
      gsap.fromTo(els,
        { y: 120, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.15, duration: 1.4, ease: 'power4.out' }
      )
    } else {
      gsap.to(els, { y: -80, opacity: 0, scale: 0.95, duration: 0.7, ease: 'power3.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex flex-col items-center justify-center px-5 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-6xl mx-auto text-center">
        <p data-animate className="text-xs md:text-sm tracking-[0.5em] uppercase text-electric mb-6 md:mb-10 font-bold glow-text">
          {'>'} Product Designer / AI-Native
        </p>

        <h1 data-animate className="text-[clamp(3.5rem,16vw,12rem)] font-bold leading-[0.85] tracking-tighter text-white mb-4 md:mb-6">
          HAMZA
          <br />
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: '2px rgba(0, 255, 136, 0.6)' }}
          >
            QURESHI
          </span>
        </h1>

        <p data-animate className="text-sm md:text-xl text-soft max-w-2xl mx-auto mb-10 md:mb-14 leading-relaxed px-2">
          10+ years building digital products where{' '}
          <span className="text-electric font-bold">AI</span>,{' '}
          <span className="text-cyan font-bold">design</span>, and{' '}
          <span className="text-rose font-bold">empathy</span> converge.
          <br className="hidden md:block" />
          <span className="text-muted"> Currently exploring the frontier of human–AI collaboration.</span>
        </p>

        <div data-animate className="flex flex-col sm:flex-row items-center gap-5 justify-center">
          <button
            onClick={onExplore}
            className="group relative w-full sm:w-auto px-14 py-5 md:py-6 bg-electric text-void text-sm md:text-base tracking-[0.25em] uppercase cursor-pointer font-bold transition-all duration-500 hover:bg-white hover:shadow-[0_0_60px_rgba(0,255,136,0.4)] active:scale-95"
          >
            View Work
          </button>
          <a
            href="mailto:hello@hamzaque.com"
            className="w-full sm:w-auto text-center px-14 py-5 md:py-6 border-2 border-white/20 text-white text-sm md:text-base tracking-[0.25em] uppercase no-underline font-bold hover:border-electric hover:text-electric hover:bg-electric/5 active:scale-95 transition-all duration-500"
          >
            Say Hello
          </a>
        </div>

        <div data-animate className="mt-14 md:mt-24 flex items-center gap-4 md:gap-8 justify-center">
          <div className="w-12 md:w-24 h-[2px] bg-electric/30" />
          <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-electric/60 font-bold">
            Oslo, Norway
          </p>
          <div className="w-12 md:w-24 h-[2px] bg-electric/30" />
        </div>
      </div>

      <div className="absolute bottom-20 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-electric/50 font-bold">Scroll</span>
        <div className="w-[2px] h-10 md:h-14 bg-gradient-to-b from-electric/70 to-transparent animate-pulse" />
      </div>
    </section>
  )
}

function WorkSection({ active }) {
  const ref = useRef()
  const scrollRef = useRef()
  const [hoveredProject, setHoveredProject] = useState(null)

  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll('[data-animate]')
    if (active) {
      gsap.fromTo(els,
        { y: 120, opacity: 0, scale: 0.85, rotateX: 8 },
        { y: 0, opacity: 1, scale: 1, rotateX: 0, stagger: 0.07, duration: 1, ease: 'power4.out', delay: 0.1 }
      )
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    } else {
      gsap.to(els, { y: -60, opacity: 0, scale: 0.95, duration: 0.5, ease: 'power2.in' })
    }
  }, [active])

  const handleTouchMove = (e) => {
    e.stopPropagation()
  }

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-start md:items-center justify-center pt-20 pb-20 md:pb-6 md:pt-20 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-6xl w-full mx-auto h-full md:h-auto flex flex-col px-5 md:px-6">
        <div data-animate className="flex items-center gap-3 md:gap-5 mb-6 md:mb-12 shrink-0">
          <span className="text-sm md:text-lg text-electric tracking-[0.3em] font-bold">02</span>
          <div className="w-12 md:w-20 h-[2px] bg-electric" />
          <h2 className="text-2xl md:text-5xl font-bold text-white tracking-tight">Selected Work</h2>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto md:overflow-visible overscroll-contain -mx-5 px-5 md:mx-0 md:px-0"
          onTouchMove={handleTouchMove}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 pb-4 md:pb-0">
            {projects.map((project) => (
              <div
                key={project.id}
                data-animate
                className="group relative p-6 md:p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-white/20 hover:bg-white/[0.06] hover:scale-[1.02] hover:-translate-y-1 active:scale-[0.98]"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className="absolute top-0 left-0 w-full h-[3px] transition-all duration-500 origin-left scale-x-0 group-hover:scale-x-100"
                  style={{ background: project.color, boxShadow: `0 0 20px ${project.color}40` }}
                />

                <div className="flex items-start justify-between mb-4 md:mb-6">
                  <div>
                    <span className="text-[10px] md:text-xs text-muted tracking-[0.25em] uppercase block">
                      {project.role}
                    </span>
                    <span className="text-[9px] md:text-[10px] text-muted/50 tracking-[0.2em] uppercase">
                      {project.year}
                    </span>
                  </div>
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6 text-muted group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>

                <h3
                  className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 transition-colors duration-300 tracking-tight"
                  style={{ color: hoveredProject === project.id ? project.color : '#f0f0ff' }}
                >
                  {project.title}
                </h3>

                <p className="text-xs md:text-sm text-soft leading-relaxed mb-5 md:mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] md:text-[11px] px-3 md:px-4 py-1.5 md:py-2 border border-white/10 text-soft tracking-[0.15em] uppercase font-bold group-hover:border-white/20 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-animate className="mt-5 md:mt-12 flex flex-wrap items-center gap-x-6 md:gap-x-10 gap-y-2 md:gap-y-3 justify-center shrink-0">
          {clients.map((client) => (
            <span key={client} className="text-[9px] md:text-xs tracking-[0.2em] uppercase text-muted/40 font-bold hover:text-electric/60 transition-colors duration-300">
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection({ active }) {
  const ref = useRef()
  const scrollRef = useRef()

  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll('[data-animate]')
    if (active) {
      gsap.fromTo(els,
        { y: 100, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 1.1, ease: 'power4.out', delay: 0.15 }
      )
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    } else {
      gsap.to(els, { y: -50, opacity: 0, duration: 0.5, ease: 'power2.in' })
    }
  }, [active])

  const handleTouchMove = (e) => {
    e.stopPropagation()
  }

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-start md:items-center justify-center pt-20 pb-20 md:pb-6 md:pt-20 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-5xl mx-auto h-full md:h-auto flex flex-col px-5 md:px-6">
        <div data-animate className="flex items-center gap-3 md:gap-5 mb-6 md:mb-14 shrink-0">
          <span className="text-sm md:text-lg text-electric tracking-[0.3em] font-bold">03</span>
          <div className="w-12 md:w-20 h-[2px] bg-electric" />
          <h2 className="text-2xl md:text-5xl font-bold text-white tracking-tight">About</h2>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto md:overflow-visible overscroll-contain -mx-5 px-5 md:mx-0 md:px-0"
          onTouchMove={handleTouchMove}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 pb-4 md:pb-0">
            <div>
              <p data-animate className="text-2xl md:text-4xl font-bold text-white leading-snug mb-6 md:mb-8 tracking-tight">
                An <span className="text-electric glow-text">empath</span> who builds in the digital realm — with{' '}
                <span className="text-cyan">AI</span> as a creative weapon.
              </p>

              <p data-animate className="text-sm md:text-base text-soft leading-relaxed mb-5 md:mb-6">
                10+ years taking ideas from napkin sketch to shipped product. I work embedded with engineering — zero gap between design intent and production code.
              </p>

              <p data-animate className="text-sm md:text-base text-soft leading-relaxed mb-5 md:mb-6">
                I don't just use AI tools — I <span className="text-electric font-bold">build with them</span>. From AI-assisted prototyping to training custom models for design research, I'm pushing the boundary of what a designer can ship alone.
              </p>

              <p data-animate className="text-sm md:text-base text-soft leading-relaxed">
                Currently the first designer at <span className="text-cyan font-bold">Jottacloud</span> — shaping cloud experiences across every platform.
              </p>
            </div>

            <div>
              <div data-animate className="mb-8 md:mb-10">
                <h3 className="text-xs md:text-sm tracking-[0.4em] uppercase text-electric mb-5 md:mb-6 font-bold">
                  {'>'} Capabilities
                </h3>
                <div className="grid grid-cols-2 gap-x-5 md:gap-x-8 gap-y-3 md:gap-y-4">
                  {['UX Strategy', 'UI Design', 'AI Integration', 'Design Systems', 'Prototyping', 'User Research', 'Product Thinking', 'Creative Coding'].map(skill => (
                    <div key={skill} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-electric shrink-0" />
                      <span className="text-xs md:text-sm text-soft font-bold">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div data-animate className="mb-8 md:mb-10">
                <h3 className="text-xs md:text-sm tracking-[0.4em] uppercase text-electric mb-5 md:mb-6 font-bold">
                  {'>'} Industries
                </h3>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {['Maritime', 'Finance', 'Cloud/SaaS', 'Aviation', 'Energy', 'Security', 'AI/ML'].map(tag => (
                    <span key={tag} className="text-[10px] md:text-xs px-4 md:px-5 py-2 md:py-2.5 border-2 border-white/10 text-soft tracking-[0.15em] uppercase font-bold hover:border-electric/40 hover:text-electric transition-all duration-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div data-animate className="p-5 md:p-6 border-l-4 border-electric bg-electric/[0.03]">
                <h3 className="text-xs md:text-sm tracking-[0.4em] uppercase text-electric mb-3 md:mb-4 font-bold">
                  {'>'} On AI
                </h3>
                <p className="text-xs md:text-sm text-soft leading-relaxed">
                  "AI doesn't replace the designer — it <span className="text-white font-bold">amplifies</span> them. I use AI as a thinking partner: to explore faster, prototype bolder, and ship work that would have been impossible alone. The future belongs to designers who speak both human and machine."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection({ active }) {
  const ref = useRef()

  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll('[data-animate]')
    if (active) {
      gsap.fromTo(els,
        { y: 100, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.14, duration: 1.2, ease: 'power4.out', delay: 0.15 }
      )
    } else {
      gsap.to(els, { y: -50, opacity: 0, duration: 0.5, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-center justify-center px-5 md:px-6 pb-20 md:pb-0 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <p data-animate className="text-xs md:text-sm tracking-[0.5em] uppercase text-electric mb-8 md:mb-12 font-bold glow-text">
          04 — Let's Build
        </p>

        <h2 data-animate className="text-[clamp(2.5rem,10vw,8rem)] font-bold leading-[0.85] tracking-tighter text-white mb-6 md:mb-10">
          Have a project
          <br />
          in mind<span className="text-electric">?</span>
        </h2>

        <p data-animate className="text-base md:text-xl text-soft max-w-xl mx-auto mb-10 md:mb-16 leading-relaxed">
          Whether it's an AI-powered product, a design system, or a bold new experience — I'm always up for ambitious projects.
        </p>

        <div data-animate className="flex flex-col sm:flex-row items-center gap-5 justify-center mb-12 md:mb-20">
          <a
            href="mailto:hello@hamzaque.com"
            className="group w-full sm:w-auto text-center px-16 py-5 md:py-7 bg-electric text-void text-base md:text-lg tracking-[0.25em] uppercase no-underline font-bold transition-all duration-500 hover:bg-white hover:shadow-[0_0_80px_rgba(0,255,136,0.4)] active:scale-95"
          >
            Get in Touch
          </a>
        </div>

        <div data-animate className="flex items-center gap-8 md:gap-12 justify-center">
          {[
            { label: 'LinkedIn', href: 'https://linkedin.com/in/hamzaque' },
            { label: 'Dribbble', href: 'https://dribbble.com/Hamzaque' },
            { label: 'Behance', href: 'https://behance.net/Hamzaque' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm tracking-[0.25em] uppercase text-muted font-bold hover:text-electric active:text-electric transition-all duration-300 no-underline py-4 px-3 hover:scale-110"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div data-animate className="mt-16 md:mt-28 hidden md:block">
          <div className="w-[2px] h-16 bg-gradient-to-b from-electric/50 to-transparent mx-auto mb-6" />
          <p className="text-xs tracking-[0.5em] uppercase text-muted/30 font-bold">
            Designed with AI — powered by curiosity
          </p>
        </div>
      </div>
    </section>
  )
}
