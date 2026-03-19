import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const projects = [
  {
    id: 1,
    title: 'Rolls-Royce Marine',
    role: 'UI Designer',
    description: 'Designed the visual language for RRM\'s digital fleet management portal. The design was so well-received it was adopted across their entire suite of tools.',
    tags: ['B2B', 'Maritime', 'Design System'],
    color: '#a78bfa',
  },
  {
    id: 2,
    title: 'Cognite',
    role: 'Lead Designer',
    description: 'Led design for Operational Intelligence and Unreal 3D Project — front-runner applications in Cognite\'s Digital Twin Suite for heavy-asset industries.',
    tags: ['AI/ML', 'Digital Twin', '3D'],
    color: '#22d3ee',
  },
  {
    id: 3,
    title: 'Jottacloud',
    role: 'First Designer',
    description: 'As the first designer, shaped the entire product experience across Desktop, Mobile, and Web — building Scandinavia\'s leading cloud service from the ground up.',
    tags: ['B2C', 'Cloud', 'Product'],
    color: '#f472b6',
  },
  {
    id: 4,
    title: 'DNB',
    role: 'UX Designer',
    description: 'Digital banking experiences for Norway\'s largest financial services group, serving millions of customers across multiple platforms.',
    tags: ['Fintech', 'Banking', 'UX'],
    color: '#a78bfa',
  },
  {
    id: 5,
    title: 'Cisco',
    role: 'UI/UX Designer',
    description: 'Enterprise networking and collaboration tools designed for scale, simplicity, and the next generation of connected workplaces.',
    tags: ['Enterprise', 'SaaS', 'Networking'],
    color: '#22d3ee',
  },
  {
    id: 6,
    title: 'Avinor',
    role: 'UX Designer',
    description: 'Digital experiences for Norway\'s airport operator — making air travel smoother for millions of passengers annually.',
    tags: ['Aviation', 'B2C', 'Gov'],
    color: '#f472b6',
  },
]

const clients = ['Rolls-Royce Marine', 'Cisco', 'DNB', 'Avinor', 'Cognite', 'DNV GL', 'Sector Alarm', 'Jottacloud']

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
      const timer = setTimeout(() => setVisible(false), 600)
      return () => clearTimeout(timer)
    }
  }, [active])

  if (!visible && !active) return null

  return (
    <div
      className="transition-opacity duration-500"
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
      gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 1, ease: 'power3.out' })
    } else {
      gsap.to(els, { y: -30, opacity: 0, duration: 0.5, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex flex-col items-center justify-center px-6 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <p data-animate className="font-mono text-xs tracking-[0.4em] uppercase text-accent mb-6">
          Digital Product Designer / Oslo, Norway
        </p>

        <h1 data-animate className="font-display text-[clamp(3rem,10vw,8rem)] font-800 leading-[0.9] tracking-tighter text-white mb-6">
          Hamza
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(167, 139, 250, 0.6)' }}>
            Qureshi
          </span>
        </h1>

        <p data-animate className="text-lg md:text-xl text-soft max-w-xl mx-auto mb-10 leading-relaxed">
          Crafting digital experiences at the intersection of
          <span className="text-accent"> empathy</span>,
          <span className="text-cyan"> technology</span>, and
          <span className="text-rose"> design</span>.
        </p>

        <div data-animate className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <button
            onClick={onExplore}
            className="group relative px-8 py-3.5 bg-transparent border border-accent/40 text-accent font-mono text-sm tracking-[0.15em] uppercase cursor-pointer hover:border-accent transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10">View Work</span>
            <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500" />
          </button>
        </div>

        <div data-animate className="mt-16 flex items-center gap-6 justify-center">
          <div className="w-12 h-[1px] bg-muted/30" />
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted">
            10+ Years / B2B & B2C / SaaS & Product
          </p>
          <div className="w-12 h-[1px] bg-muted/30" />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent to-accent/50 animate-pulse" />
      </div>
    </section>
  )
}

function WorkSection({ active }) {
  const ref = useRef()
  const [hoveredProject, setHoveredProject] = useState(null)

  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll('[data-animate]')
    if (active) {
      gsap.fromTo(els, { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.2 })
    } else {
      gsap.to(els, { y: -40, opacity: 0, duration: 0.4, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-center justify-center px-6 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-6xl w-full mx-auto">
        <div data-animate className="flex items-center gap-4 mb-8">
          <span className="font-mono text-xs text-accent tracking-[0.2em]">02</span>
          <div className="w-12 h-[1px] bg-accent/30" />
          <h2 className="font-display text-2xl font-600 text-white">Selected Work</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              data-animate
              className="group relative p-6 border border-white/5 bg-white/[0.02] backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-white/10 hover:bg-white/[0.04]"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className="absolute top-0 left-0 w-full h-[1px] transition-all duration-700 origin-left scale-x-0 group-hover:scale-x-100"
                style={{ background: project.color }}
              />

              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-[10px] text-muted tracking-[0.2em] uppercase">
                  {project.role}
                </span>
                <svg
                  className="w-4 h-4 text-muted group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>

              <h3
                className="font-display text-xl font-600 mb-3 transition-colors duration-300"
                style={{ color: hoveredProject === project.id ? project.color : '#f9fafb' }}
              >
                {project.title}
              </h3>

              <p className="text-sm text-muted leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="font-mono text-[10px] px-2 py-1 border border-white/10 text-muted tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div data-animate className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 justify-center">
          {clients.map((client, i) => (
            <span key={client} className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted/50">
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

  useEffect(() => {
    if (!ref.current) return
    const els = ref.current.querySelectorAll('[data-animate]')
    if (active) {
      gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: 'power3.out', delay: 0.2 })
    } else {
      gsap.to(els, { y: -30, opacity: 0, duration: 0.4, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-center justify-center px-6 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-4xl mx-auto">
        <div data-animate className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs text-accent tracking-[0.2em]">03</span>
          <div className="w-12 h-[1px] bg-accent/30" />
          <h2 className="font-display text-2xl font-600 text-white">About</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p data-animate className="text-2xl md:text-3xl font-display font-500 text-white leading-snug mb-6">
              I'm an <span className="text-accent">empath</span> who solves problems in the digital realm.
            </p>

            <p data-animate className="text-soft leading-relaxed mb-4">
              With over a decade of experience, I've mastered taking ideas through the entire product development lifecycle — from concept to shipped reality.
            </p>

            <p data-animate className="text-soft leading-relaxed mb-6">
              I work right next to developers to deliver designs with minimal discrepancies between intent and final product. My past projects range from complex B2B SaaS to planet-scale B2C products.
            </p>

            <p data-animate className="text-soft leading-relaxed">
              Currently shaping cloud experiences at <span className="text-cyan">Jottacloud</span> as their first designer — working across Desktop, Mobile, and Web teams.
            </p>
          </div>

          <div>
            <div data-animate className="mb-8">
              <h3 className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">Capabilities</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {['UX Strategy', 'UI Design', 'Interaction Design', 'Design Systems', 'Prototyping', 'User Research', 'Product Thinking', 'Motion Design'].map(skill => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-accent rounded-full" />
                    <span className="text-sm text-soft">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div data-animate className="mb-8">
              <h3 className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">Industries</h3>
              <div className="flex flex-wrap gap-2">
                {['Maritime', 'Finance', 'Cloud/SaaS', 'Aviation', 'Energy', 'Security', 'AI/ML'].map(tag => (
                  <span key={tag} className="font-mono text-[10px] px-3 py-1.5 border border-white/10 text-soft tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div data-animate>
              <h3 className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">Philosophy</h3>
              <p className="text-sm text-muted italic border-l border-accent/30 pl-4">
                "Understand first, then solve. The best design isn't the one that looks prettiest — it's the one that makes complexity feel simple."
              </p>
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
      gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 1, ease: 'power3.out', delay: 0.2 })
    } else {
      gsap.to(els, { y: -30, opacity: 0, duration: 0.4, ease: 'power2.in' })
    }
  }, [active])

  return (
    <section
      ref={ref}
      className={`fixed inset-0 flex items-center justify-center px-6 ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div className="max-w-3xl mx-auto text-center">
        <p data-animate className="font-mono text-xs tracking-[0.4em] uppercase text-accent mb-8">
          04 — Let's Connect
        </p>

        <h2 data-animate className="font-display text-[clamp(2.5rem,7vw,5rem)] font-800 leading-[0.95] tracking-tighter text-white mb-6">
          Have a project
          <br />
          in mind<span className="text-accent">?</span>
        </h2>

        <p data-animate className="text-lg text-soft max-w-md mx-auto mb-12 leading-relaxed">
          I'm always interested in hearing about new projects and opportunities. Let's create something extraordinary together.
        </p>

        <div data-animate className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-16">
          <a
            href="mailto:hello@hamzaque.com"
            className="group relative px-10 py-4 bg-accent text-void font-mono text-sm tracking-[0.15em] uppercase no-underline transition-all duration-500 hover:bg-accent-bright"
          >
            Get in Touch
          </a>
        </div>

        <div data-animate className="flex items-center gap-8 justify-center">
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
              className="font-mono text-xs tracking-[0.15em] uppercase text-muted hover:text-accent transition-colors duration-300 no-underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div data-animate className="mt-20">
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent/30 to-transparent mx-auto mb-4" />
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted/40">
            Designed with depth
          </p>
        </div>
      </div>
    </section>
  )
}
