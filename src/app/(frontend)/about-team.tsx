'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useEffect, useRef, useState } from 'react'

gsap.registerPlugin(useGSAP)

const SLIDE_SECONDS = 0.6
const DRAG_THRESHOLD = 48

type MemberGroup = 'Management' | 'Advisors'

type Member = {
  id: string
  group: MemberGroup
  name: string
  title: string
  summary: string
  bio: string[]
  initials: string
  cardImage?: string
  portrait?: string
}

const members: Member[] = [
  {
    id: 'tuan-anh-tran',
    group: 'Management',
    name: 'Dr. Tuan Anh Tran',
    title: 'Cofounder & CEO',
    summary:
      'Ph.D. in technology from the University of Oxford, with experience in emerging technologies and deep-tech ventures.',
    bio: [
      'Dr. Tuan Anh Tran is a deep-tech entrepreneur and former VC investor with a PhD in advanced technologies from Oxford University. His background spans frontier technology research, advanced engineering, and startup innovation across Asia, Europe, and the US.',
      'Prior to cofounding Forte, he worked on next-gen technologies in Silicon Valley and invested in more than 20 deep-tech startups globally, focusing on artificial intelligence, robotics, advanced hardware, and other frontier technologies.',
    ],
    initials: 'TA',
    cardImage: '/images/about/members/tuan-anh-card.webp',
    portrait: '/images/about/members/tuan-anh-portrait.webp',
  },
  {
    id: 'khoa-pham',
    group: 'Management',
    name: 'Khoa Pham',
    title: 'Cofounder & CCO',
    summary:
      'International political analyst and entrepreneur, trained at the Fletcher School at Tufts University, with 15+ years of leadership experience.',
    bio: [
      'Khoa Pham is a seasoned entrepreneur, investor, and international affairs specialist trained at Fletcher School of Tufts University (USA). He has more than 15 years of experience building one of the region’s leading edtech businesses serving over 100,000 students.',
      'Khoa is a former investment banker, a founding member of WEF’s Global Shapers Vietnam, and the founder of VietBroader and other organizations connecting elite Vietnamese minds. He also serves as a board member of prominent international schools in Vietnam.',
    ],
    initials: 'KP',
    cardImage: '/images/about/members/khoa-pham.webp',
    portrait: '/images/about/members/khoa-pham.webp',
  },
  {
    id: 'duc-nguyen',
    group: 'Management',
    name: 'Duc Nguyen',
    title: 'Products Head',
    summary:
      'Senior systems engineer trained at KTH in Sweden, with 15+ years of experience in wireless signal and digital systems.',
    bio: [
      'Duc Nguyen is a seasoned technologist and infrastructure architect trained at the KTH Royal Institute of Technology (Sweden) with an MSc in Electrical Engineering. He has 15 years of experience in advanced data-centric systems, spanning frontier tech R&D, solutions development, and large-scale deployment.',
      'Duc used to lead the end-to-end engineering and rollout of mission-critical digital infrastructure, including building large-scale data centers and nationwide sports live-streaming platforms used by millions of users.',
    ],
    initials: 'DN',
  },
  {
    id: 'deep-tech-advisor',
    group: 'Advisors',
    name: 'Deep-Tech Advisor',
    title: 'Computer Vision & Aerospace Systems',
    summary:
      'Deep-tech scientist and engineering leader with over 15 years of experience in computer vision and machine learning. Led autonomous drone development for a major European defence company.',
    bio: [
      'Deep-tech scientist and engineering leader with a Ph.D. in Computer Science from École des Mines de Paris. He brings over 15 years of experience in computer vision and machine learning, with a background spanning advanced algorithms and aerospace systems innovation. He specializes in computational fluid dynamics (CFD) and led the development of autonomous drones for a European defence major.',
    ],
    initials: 'DT',
  },
  {
    id: 'ai-research-advisor',
    group: 'Advisors',
    name: 'AI Research Advisor',
    title: 'Machine Learning & Data Systems',
    summary:
      'AI researcher and technology leader with over 15 years of R&D experience. He has led AI and data initiatives at startups and established technology companies.',
    bio: [
      'Seasoned AI researcher and technology leader trained at Johns Hopkins University, where he earned his Ph.D. in Electrical Engineering. He has more than 15 years of R&D experience in computer vision and machine learning, scaling advanced data solutions across high-growth markets. Throughout his career, he has spearheaded AI and big data initiatives at both agile startups and prominent national and regional technology champions.',
    ],
    initials: 'AR',
  },
  {
    id: 'industrial-systems-advisor',
    group: 'Advisors',
    name: 'Industrial Systems Advisor',
    title: 'Simulation & Advanced Manufacturing',
    summary:
      'Research scientist with over 15 years of R&D experience at a national laboratory, focused on physical systems simulation and advanced manufacturing for next-generation powertrains.',
    bio: [
      'Accomplished research scientist and industrial systems expert with a Ph.D. in Digital Imaging from Oxford University. He brings over 15 years of R&D experience within a tier-1 national laboratory, bridging frontier research with heavy engineering. His work focuses on physical systems simulation and the advanced manufacturing of next-generation powertrains.',
    ],
    initials: 'IS',
  },
]

const groups: MemberGroup[] = ['Management', 'Advisors']

function MemberMark({ initials, variant }: { initials: string; variant: 'card' | 'square' }) {
  return (
    <div className={`member-mark member-mark--${variant}`}>
      <span>{initials}</span>
    </div>
  )
}

function MemberVisual({
  member,
  variant,
}: {
  member: Member
  variant: 'card' | 'square'
}) {
  const src = variant === 'card' ? member.cardImage : member.portrait
  if (!src) return <MemberMark initials={member.initials} variant={variant} />

  return <img alt="" className="member-visual" draggable={false} src={src} />
}

function MemberCard({
  member,
  bodyClassName,
  onOpen,
}: {
  member: Member
  bodyClassName: string
  onOpen: () => void
}) {
  return (
    <button
      className="member-card"
      type="button"
      aria-label={`${member.name}, ${member.title}. Details`}
      onClick={onOpen}
    >
      <div className="member-card__photo">
        <MemberVisual member={member} variant="card" />
      </div>
      <div className="member-card__info">
        <div className="member-card__heading">
          <p className={`member-card__name ${bodyClassName}`}>{member.name}</p>
          <p className={`member-card__role ${bodyClassName}`}>{member.title}</p>
        </div>
        <p className={`member-card__summary ${bodyClassName}`}>{member.summary}</p>
        <span className={`member-card__details ${bodyClassName}`}>
          Details
          <span aria-hidden="true" className="member-card__chevron" />
        </span>
      </div>
    </button>
  )
}

function MemberPeek({
  member,
  side,
  bodyClassName,
  onOpen,
}: {
  member: Member
  side: 'prev' | 'next'
  bodyClassName: string
  onOpen: () => void
}) {
  return (
    <button className={`team__peek team__peek--${side}`} type="button" onClick={onOpen}>
      {side === 'prev' ? (
        <span className="team__peek-photo">
          <MemberVisual member={member} variant="square" />
        </span>
      ) : null}
      <span className={`team__peek-copy ${bodyClassName}`}>
        <span className="team__peek-name">{member.name}</span>
        <span className="team__peek-role">{member.title}</span>
      </span>
      {side === 'next' ? (
        <span className="team__peek-photo">
          <MemberVisual member={member} variant="square" />
        </span>
      ) : null}
    </button>
  )
}

function MemberDetail({
  member,
  bodyClassName,
  layout,
  onBack,
  onOpen,
}: {
  member: Member
  bodyClassName: string
  layout: 'desktop' | 'mobile'
  onBack: () => void
  onOpen: (id: string) => void
}) {
  const siblings = members.filter((item) => item.group === member.group)
  const index = siblings.findIndex((item) => item.id === member.id)
  const previous = index > 0 ? siblings[index - 1] : null
  const next = index < siblings.length - 1 ? siblings[index + 1] : null

  return (
    <div className={`team__detail team__detail--${layout}`}>
      {layout === 'desktop' ? (
        <nav aria-label="Team" className="team__crumb">
          <button className="team__back" type="button" onClick={onBack}>
            Team
          </button>
          <span aria-hidden="true" className="team__crumb-chevron" />
          <span className="team__crumb-group">{member.group}</span>
        </nav>
      ) : (
        <div className="team__detail-bar">
          <button aria-label="Back to team" className="team__back" type="button" onClick={onBack}>
            <span aria-hidden="true" className="team__back-icon" />
          </button>
          <p className={`team__detail-title ${bodyClassName}`}>Detail Bio</p>
          <span aria-hidden="true" className="team__detail-spacer" />
        </div>
      )}
      <div className="team__profile">
        <div className="team__portrait">
          <MemberVisual member={member} variant="square" />
        </div>
        <div className="team__profile-copy">
          <div className="team__profile-heading">
            <h2 className={layout === 'mobile' ? `team__profile-name ${bodyClassName}` : 'team__profile-name'}>
              {member.name}
            </h2>
            <p className={`team__profile-role ${bodyClassName}`}>{member.title}</p>
          </div>
          <div className={`team__profile-bio ${bodyClassName}`}>
            {member.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      {layout === 'desktop' && (previous || next) ? (
        <div className="team__peeks">
          {previous ? (
            <MemberPeek
              bodyClassName={bodyClassName}
              member={previous}
              side="prev"
              onOpen={() => onOpen(previous.id)}
            />
          ) : null}
          {next ? (
            <MemberPeek
              bodyClassName={bodyClassName}
              member={next}
              side="next"
              onOpen={() => onOpen(next.id)}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function MemberCarousel({
  label,
  people,
  bodyClassName,
  onOpen,
}: {
  label: string
  people: Member[]
  bodyClassName: string
  onOpen: (id: string) => void
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const goToRef = useRef<(index: number) => void>(() => {})
  const suppressClick = useRef(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const lastIndex = people.length - 1

  useGSAP((_context, contextSafe) => {
    const root = rootRef.current
    const track = root?.querySelector<HTMLElement>('.team__track')
    const viewport = root?.querySelector<HTMLElement>('.team__viewport')
    if (!root || !track || !viewport || !contextSafe) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const indexRef = { current: 0 }
    let slideTween: gsap.core.Tween | null = null
    let drag: { pointerId: number; x: number; origin: number } | null = null

    const step = () => {
      const card = track.querySelector<HTMLElement>('.member-card')
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 12
      return (card?.offsetWidth || 312) + gap
    }

    const playback = {
      goTo: (_next: number) => {},
    }

    playback.goTo = contextSafe((next: number) => {
      const index = Math.max(0, Math.min(lastIndex, next))
      indexRef.current = index
      setActiveIndex(index)
      slideTween?.kill()
      slideTween = gsap.to(track, {
        x: -index * step(),
        duration: reducedMotion ? 0 : SLIDE_SECONDS,
        ease: 'power2.inOut',
        overwrite: 'auto',
      })
    })

    goToRef.current = playback.goTo

    const snapBack = contextSafe(() => {
      slideTween?.kill()
      slideTween = gsap.to(track, {
        x: -indexRef.current * step(),
        duration: reducedMotion ? 0 : 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      drag = {
        pointerId: event.pointerId,
        x: event.clientX,
        origin: Number(gsap.getProperty(track, 'x')) || 0,
      }
      viewport.setPointerCapture(event.pointerId)
    }

    const onPointerMove = contextSafe((event: PointerEvent) => {
      if (!drag || drag.pointerId !== event.pointerId) return
      const delta = event.clientX - drag.x
      if (Math.abs(delta) > 8) suppressClick.current = true
      gsap.set(track, { x: drag.origin + delta })
    })

    const onPointerUp = contextSafe((event: PointerEvent) => {
      if (!drag || drag.pointerId !== event.pointerId) return
      const delta = event.clientX - drag.x
      drag = null

      if (Math.abs(delta) >= DRAG_THRESHOLD) {
        const next = indexRef.current + (delta < 0 ? 1 : -1)
        if (next < 0 || next > lastIndex) {
          snapBack()
          return
        }
        playback.goTo(next)
        return
      }

      snapBack()
    })

    const onResize = contextSafe(() => {
      gsap.set(track, { x: -indexRef.current * step() })
    })

    viewport.addEventListener('pointerdown', onPointerDown)
    viewport.addEventListener('pointermove', onPointerMove)
    viewport.addEventListener('pointerup', onPointerUp)
    viewport.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('resize', onResize)

    return () => {
      viewport.removeEventListener('pointerdown', onPointerDown)
      viewport.removeEventListener('pointermove', onPointerMove)
      viewport.removeEventListener('pointerup', onPointerUp)
      viewport.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('resize', onResize)
    }
  }, { scope: rootRef })

  return (
    <div
      aria-label={label}
      aria-roledescription="carousel"
      className="team__carousel"
      ref={rootRef}
    >
      <div className="team__viewport">
        <div className="team__track">
          {people.map((member) => (
            <MemberCard
              bodyClassName={bodyClassName}
              key={member.id}
              member={member}
              onOpen={() => {
                if (suppressClick.current) {
                  suppressClick.current = false
                  return
                }
                onOpen(member.id)
              }}
            />
          ))}
        </div>
      </div>
      <div className="team__controls">
        <button
          aria-label={`Previous ${label}`}
          className="team__nav"
          disabled={activeIndex === 0}
          type="button"
          onClick={() => goToRef.current(activeIndex - 1)}
        >
          <span aria-hidden="true" className="team__nav-icon team__nav-icon--left" />
        </button>
        <button
          aria-label={`Next ${label}`}
          className="team__nav"
          disabled={activeIndex === lastIndex}
          type="button"
          onClick={() => goToRef.current(activeIndex + 1)}
        >
          <span aria-hidden="true" className="team__nav-icon team__nav-icon--right" />
        </button>
      </div>
    </div>
  )
}

function TeamIntro({ bodyClassName }: { bodyClassName: string }) {
  return (
    <>
      <p className={`team__eyebrow ${bodyClassName}`}>Meet Our Team</p>
      <h2 className="team__title">A multidisciplinary team with a shared mission.</h2>
      <p className={`team__body ${bodyClassName}`}>
        Forte is led by engineers, researchers, and operators with global experience in deep
        technology, systems engineering, and real-world deployment.
      </p>
    </>
  )
}

export function AboutTeam({ bodyClassName }: { bodyClassName: string }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = members.find((member) => member.id === selectedId) ?? null

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !selectedId) return

    section.scrollIntoView({ block: 'start' })
    const back = Array.from(section.querySelectorAll<HTMLButtonElement>('.team__back')).find(
      (button) => button.offsetParent !== null,
    )
    back?.focus()
  }, [selectedId])

  return (
    <section
      aria-label="A multidisciplinary team with a shared mission."
      className="team"
      id="about"
      ref={sectionRef}
    >
      <div className="team__desktop">
        {selected ? (
          <MemberDetail
            bodyClassName={bodyClassName}
            layout="desktop"
            member={selected}
            onBack={() => setSelectedId(null)}
            onOpen={setSelectedId}
          />
        ) : (
          <>
            <div className="team__heading-block">
              <p className={`team__pill ${bodyClassName}`}>Meet Our Team</p>
              <h2 className="team__desktop-title">A multidisciplinary team with a shared mission.</h2>
              <p className={`team__lead ${bodyClassName}`}>
                Forte is led by engineers, researchers, and operators with global experience in deep
                technology, systems engineering, and real-world deployment.
              </p>
            </div>
            <div className="team__groups">
              {groups.map((group) => (
                <div className="team__group" key={group}>
                  <h3 className="team__group-title">{group}</h3>
                  <div className="team__cards">
                    {members
                      .filter((member) => member.group === group)
                      .map((member) => (
                        <MemberCard
                          bodyClassName={bodyClassName}
                          key={member.id}
                          member={member}
                          onOpen={() => setSelectedId(member.id)}
                        />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="team__mobile">
        {selected ? (
          <MemberDetail
            bodyClassName={bodyClassName}
            layout="mobile"
            member={selected}
            onBack={() => setSelectedId(null)}
            onOpen={setSelectedId}
          />
        ) : (
          <>
            <div className="team__copy">
              <TeamIntro bodyClassName={bodyClassName} />
            </div>
            {groups.map((group) => (
              <div className="team__mobile-group" key={group}>
                <h3 className={`team__group-label ${bodyClassName}`}>{group}</h3>
                <MemberCarousel
                  bodyClassName={bodyClassName}
                  label={group}
                  people={members.filter((member) => member.group === group)}
                  onOpen={setSelectedId}
                />
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  )
}
