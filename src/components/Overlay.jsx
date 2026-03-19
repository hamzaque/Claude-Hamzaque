import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const projects = [
  {
    id: 1,
    title: 'Cognite',
    role: 'Lead Designer',
    description: 'AI/ML applications powering Cognite\'s Digital Twin platform for heavy-asset industries.',
    tags: ['AI/ML', 'Digital Twin', '3D', 'B2B'],
    color: '#00ff88',
  },
  {
    id: 2,
    title: 'Rolls-Royce Marine',
    role: 'UI Designer',
    description: 'Visual language for digital fleet management — adopted across their entire maritime software suite.',
    tags: ['Maritime', 'Design System', 'B2B'],
    color: '#8b5cf6',
  },
  {
    id: 3,
    title: 'Jottacloud',
    role: 'First Designer',
    description: 'Shaped the entire product experience across Desktop, Mobile, and Web — Scandinavia\'s leading cloud service.',
    tags: ['B2C', 'Cloud', 'Product'],
    color: '#00d4ff',
  },
  {
    id: 4,
    title: 'DNB',
    role: 'UX Designer',
    description: 'Digital banking for Norway\'s largest financial group. Rethinking how millions interact with their money.',
    tags: ['Fintech', 'Banking', 'UX'],
    color: '#ff3366',
  },
  {
    id: 5,
    title: 'Cisco',
    role: 'UI/UX Designer',
    description: 'Enterprise collaboration tools for the next generation of connected workplaces.',
    tags: ['Enterprise', 'SaaS'],
    color: '#8b5cf6',
  },
  {
    id: 6,
    title: 'Avinor',
    role: 'UX Designer',
    description: 'Digital experiences for Norway\'s airport operator — smoother air travel for millions.',
    tags: ['Aviation', 'B2C', 'Gov'],
    color: '#00d4ff',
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
      const timer = setTimeout(() => setVisible(false), 700)
      return () => clearTimeout(timer)
    }
  }, [active])

  if (!visible && !active) return null

  return (
    <div
      className="transition-opacity duration-600"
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
      gsap.fromTo(els, { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.2, ease: 'power3.out' })
    } else {
      gsap.to(els, { y: -50, opacity: 0, duration: 0.6, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex flex-col items-center justify-center px-5 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-5xl mx-auto text-center">
        <p data-animate className="text-[10px] md:text-xs tracking-[0.4em] md:tracking-[0.5em] uppercase text-electric mb-5 md:mb-8">
          Product Designer / AI-Forward
        </p>

        <h1 data-animate className="font-display text-[clamp(3.2rem,14vw,10rem)] font-800 leading-[0.85] tracking-tighter text-white mb-3 md:mb-4">
          Hamza
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(139, 92, 246, 0.7)' }}>
            Qureshi
          </span>
        </h1>

        <p data-animate className="text-[13px] md:text-lg text-soft max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-2">
          10+ years crafting digital products where
          <span className="text-electric font-bold"> AI</span>,
          <span className="text-cyan font-bold"> design</span>, and
          <span className="text-rose font-bold"> empathy</span> converge.
        </p>

        <div data-animate className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <button
            onClick={onExplore}
            className="group relative w-full sm:w-auto px-10 py-4 md:py-5 bg-transparent border-2 border-electric/50 text-electric text-sm tracking-[0.2em] uppercase cursor-pointer hover:border-electric hover:bg-electric/10 active:bg-electric/20 transition-all duration-400"
          >
            <span className="relative z-10 font-bold">View Work</span>
          </button>
          <a
            href="mailto:hello@hamzaque.com"
            className="w-full sm:w-auto text-center px-10 py-4 md:py-5 bg-white/5 border border-white/10 text-white text-sm tracking-[0.2em] uppercase no-underline hover:bg-white/10 active:bg-white/15 transition-all duration-400"
          >
            Say Hello
          </a>
        </div>

        <div data-animate className="mt-10 md:mt-20 flex items-center gap-4 md:gap-6 justify-center">
          <div className="w-10 md:w-16 h-[1px] bg-accent/30" />
          <p className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-muted">
            Oslo, Norway
          </p>
          <div className="w-10 md:w-16 h-[1px] bg-accent/30" />
        </div>
      </div>

      <div className="absolute bottom-20 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-muted/60">Scroll</span>
        <div className="w-[1px] h-8 md:h-10 bg-gradient-to-b from-electric/60 to-transparent animate-pulse" />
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
      gsap.fromTo(els, { y: 100, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.9, ease: 'power3.out', delay: 0.15 })
      // Reset scroll on enter
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    } else {
      gsap.to(els, { y: -50, opacity: 0, duration: 0.5, ease: 'power2.in' })
    }
  }, [active])

  // Prevent swipe navigation when scrolling cards on mobile
  const handleTouchMove = (e) => {
    e.stopPropagation()
  }

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-start md:items-center justify-center pt-20 pb-20 md:pb-6 md:pt-20 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-6xl w-full mx-auto h-full md:h-auto flex flex-col px-5 md:px-6">
        <div data-animate className="flex items-center gap-3 md:gap-4 mb-5 md:mb-10 shrink-0">
          <span className="text-xs md:text-sm text-electric tracking-[0.3em] font-bold">02</span>
          <div className="w-10 md:w-16 h-[2px] bg-electric/40" />
          <h2 className="font-display text-2xl md:text-4xl font-700 text-white">Selected Work</h2>
        </div>

        {/* Scrollable card area on mobile */}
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
                className="group relative p-5 md:p-7 border border-white/5 bg-white/[0.02] backdrop-blur-sm cursor-pointer transition-all duration-400 hover:border-white/15 hover:bg-white/[0.06] active:bg-white/[0.08]"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className="absolute top-0 left-0 w-full h-[2px] transition-all duration-500 origin-left scale-x-0 group-hover:scale-x-100"
                  style={{ background: project.color }}
                />

                <div className="flex items-start justify-between mb-3 md:mb-5">
                  <span className="text-[10px] md:text-[11px] text-muted tracking-[0.25em] uppercase">
                    {project.role}
                  </span>
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5 text-muted group-hover:text-white transition-all duration-300"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>

                <h3
                  className="font-display text-xl md:text-2xl font-700 mb-2 md:mb-3 transition-colors duration-300"
                  style={{ color: hoveredProject === project.id ? project.color : '#f0f0ff' }}
                >
                  {project.title}
                </h3>

                <p className="text-[12px] md:text-sm text-muted leading-relaxed mb-4 md:mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] md:text-[10px] px-2.5 md:px-3 py-1 md:py-1.5 border border-white/10 text-soft tracking-[0.15em] uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-animate className="mt-4 md:mt-10 flex flex-wrap items-center gap-x-5 md:gap-x-8 gap-y-2 md:gap-y-3 justify-center shrink-0">
          {clients.map((client) => (
            <span key={client} className="text-[8px] md:text-[10px] tracking-[0.2em] uppercase text-muted/40">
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
      gsap.fromTo(els, { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: 'power3.out', delay: 0.2 })
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    } else {
      gsap.to(els, { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' })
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
        <div data-animate className="flex items-center gap-3 md:gap-4 mb-6 md:mb-14 shrink-0">
          <span className="text-xs md:text-sm text-electric tracking-[0.3em] font-bold">03</span>
          <div className="w-10 md:w-16 h-[2px] bg-electric/40" />
          <h2 className="font-display text-2xl md:text-4xl font-700 text-white">About</h2>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto md:overflow-visible overscroll-contain -mx-5 px-5 md:mx-0 md:px-0"
          onTouchMove={handleTouchMove}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 pb-4 md:pb-0">
            <div>
              <p data-animate className="text-xl md:text-4xl font-display font-600 text-white leading-snug mb-6 md:mb-8">
                An <span className="text-electric">empath</span> who solves problems in the digital realm — with
                <span className="text-cyan"> AI</span> as a creative partner.
              </p>

              <p data-animate className="text-[13px] md:text-base text-soft leading-relaxed mb-4 md:mb-5">
                With over a decade of experience, I've taken ideas through the entire product lifecycle — from concept to shipped reality. I work embedded with engineering teams to ship designs with zero discrepancy.
              </p>

              <p data-animate className="text-[13px] md:text-base text-soft leading-relaxed mb-4 md:mb-5">
                I actively integrate AI into my design workflow — using it for ideation, prototyping, research synthesis, and pushing the boundaries of what's possible.
              </p>

              <p data-animate className="text-[13px] md:text-base text-soft leading-relaxed">
                Currently shaping cloud experiences at <span className="text-cyan font-bold">Jottacloud</span> — their first designer, working across Desktop, Mobile, and Web.
              </p>
            </div>

            <div>
              <div data-animate className="mb-8 md:mb-10">
                <h3 className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-electric mb-4 md:mb-5 font-bold">Capabilities</h3>
                <div className="grid grid-cols-2 gap-x-4 md:gap-x-6 gap-y-2.5 md:gap-y-3">
                  {['UX Strategy', 'UI Design', 'AI Integration', 'Design Systems', 'Prototyping', 'User Research', 'Product Thinking', 'Motion Design'].map(skill => (
                    <div key={skill} className="flex items-center gap-2.5 md:gap-3">
                      <div className="w-1.5 h-1.5 bg-electric rounded-full shrink-0" />
                      <span className="text-[12px] md:text-sm text-soft">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div data-animate className="mb-8 md:mb-10">
                <h3 className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-electric mb-4 md:mb-5 font-bold">Industries</h3>
                <div className="flex flex-wrap gap-2">
                  {['Maritime', 'Finance', 'Cloud/SaaS', 'Aviation', 'Energy', 'Security', 'AI/ML'].map(tag => (
                    <span key={tag} className="text-[9px] md:text-[10px] px-3 md:px-4 py-1.5 md:py-2 border border-white/10 text-soft tracking-[0.15em] uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div data-animate>
                <h3 className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-electric mb-4 md:mb-5 font-bold">On AI</h3>
                <p className="text-[12px] md:text-sm text-muted italic border-l-2 border-electric/40 pl-4 md:pl-5 leading-relaxed">
                  "AI doesn't replace the designer — it amplifies them. I use AI as a thinking partner: to explore faster, prototype bolder, and deliver work that would have been impossible alone."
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
      gsap.fromTo(els, { y: 80, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 1.1, ease: 'power3.out', delay: 0.2 })
    } else {
      gsap.to(els, { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-center justify-center px-5 md:px-6 pb-20 md:pb-0 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-3xl mx-auto text-center">
        <p data-animate className="text-[10px] md:text-xs tracking-[0.4em] md:tracking-[0.5em] uppercase text-electric mb-6 md:mb-10 font-bold">
          04 — Let's Build
        </p>

        <h2 data-animate className="font-display text-[clamp(2.2rem,8vw,6rem)] font-800 leading-[0.9] tracking-tighter text-white mb-5 md:mb-8">
          Have a project
          <br />
          in mind<span className="text-electric">?</span>
        </h2>

        <p data-animate className="text-[14px] md:text-lg text-soft max-w-lg mx-auto mb-8 md:mb-14 leading-relaxed">
          Whether it's an AI-powered product, a design system, or a bold new experience — I'm always up for ambitious projects.
        </p>

        <div data-animate className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-10 md:mb-16">
          <a
            href="mailto:hello@hamzaque.com"
            className="group w-full sm:w-auto text-center px-12 py-4 md:py-5 bg-electric text-void text-sm tracking-[0.2em] uppercase no-underline font-bold transition-all duration-400 hover:bg-white active:bg-white/90 hover:shadow-[0_0_40px_rgba(0,255,136,0.3)]"
          >
            Get in Touch
          </a>
        </div>

        <div data-animate className="flex items-center gap-6 md:gap-10 justify-center">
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
              className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-muted hover:text-electric active:text-electric transition-colors duration-300 no-underline py-3 px-2"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div data-animate className="mt-12 md:mt-24 hidden md:block">
          <div className="w-[1px] h-14 bg-gradient-to-b from-electric/40 to-transparent mx-auto mb-5" />
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted/30">
            Designed with depth — powered by curiosity
          </p>
        </div>
      </div>
    </section>
  )
}
