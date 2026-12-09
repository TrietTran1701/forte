'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useEffect, useRef, useState } from 'react'

import type { TeamMember } from '@/lib/content/types'

gsap.registerPlugin(useGSAP)

const SLIDE_SECONDS = 0.6
const DRAG_THRESHOLD = 48

type Member = TeamMember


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
  detailsLabel,
  onOpen,
}: {
  member: Member
  bodyClassName: string
  detailsLabel: string
  onOpen: () => void
}) {
  return (
    <button
      className="member-card"
      type="button"
      aria-label={`${member.name}, ${member.title}. ${detailsLabel}`}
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
          {detailsLabel}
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
  members,
  bodyClassName,
  layout,
  crumbLabel,
  detailTitle,
  backLabel,
  onBack,
  onOpen,
}: {
  member: Member
  members: Member[]
  bodyClassName: string
  layout: 'desktop' | 'mobile'
  crumbLabel: string
  detailTitle: string
  backLabel: string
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
        <nav aria-label={crumbLabel} className="team__crumb">
          <button className="team__back" type="button" onClick={onBack}>
            {crumbLabel}
          </button>
          <span aria-hidden="true" className="team__crumb-chevron" />
          <span className="team__crumb-group">{member.groupLabel}</span>
        </nav>
      ) : (
        <div className="team__detail-bar">
          <button aria-label={backLabel} className="team__back" type="button" onClick={onBack}>
            <span aria-hidden="true" className="team__back-icon" />
          </button>
          <p className={`team__detail-title ${bodyClassName}`}>{detailTitle}</p>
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
  detailsLabel,
  onOpen,
}: {
  label: string
  people: Member[]
  bodyClassName: string
  detailsLabel: string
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
              detailsLabel={detailsLabel}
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

function TeamIntro({
  bodyClassName,
  eyebrow,
  title,
  body,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  body: string
}) {
  return (
    <>
      <p className={`team__eyebrow ${bodyClassName}`}>{eyebrow}</p>
      <h2 className="team__title">{title}</h2>
      <p className={`team__body ${bodyClassName}`}>{body}</p>
    </>
  )
}

export function AboutTeam({
  bodyClassName,
  members,
  eyebrow,
  title,
  body,
  managementLabel,
  advisorsLabel,
  detailsLabel,
  detailTitle,
  backLabel,
  crumbLabel,
}: {
  bodyClassName: string
  members: Member[]
  eyebrow: string
  title: string
  body: string
  managementLabel: string
  advisorsLabel: string
  detailsLabel: string
  detailTitle: string
  backLabel: string
  crumbLabel: string
}) {
  const groups = [
    { id: 'management' as const, label: managementLabel },
    { id: 'advisors' as const, label: advisorsLabel },
  ]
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
      aria-label={title}
      className="team"
      id="about"
      ref={sectionRef}
    >
      <div className="team__desktop">
        {selected ? (
          <MemberDetail
            backLabel={backLabel}
            bodyClassName={bodyClassName}
            crumbLabel={crumbLabel}
            detailTitle={detailTitle}
            layout="desktop"
            member={selected}
            members={members}
            onBack={() => setSelectedId(null)}
            onOpen={setSelectedId}
          />
        ) : (
          <>
            <div className="team__heading-block">
              <p className={`team__pill ${bodyClassName}`}>{eyebrow}</p>
              <h2 className="team__desktop-title">{title}</h2>
              <p className={`team__lead ${bodyClassName}`}>{body}</p>
            </div>
            <div className="team__groups">
              {groups.map((group) => (
                <div className="team__group" key={group.id}>
                  <h3 className="team__group-title">{group.label}</h3>
                  <div className="team__cards">
                    {members
                      .filter((member) => member.group === group.id)
                      .map((member) => (
                        <MemberCard
                          bodyClassName={bodyClassName}
                          detailsLabel={detailsLabel}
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
            backLabel={backLabel}
            bodyClassName={bodyClassName}
            crumbLabel={crumbLabel}
            detailTitle={detailTitle}
            layout="mobile"
            member={selected}
            members={members}
            onBack={() => setSelectedId(null)}
            onOpen={setSelectedId}
          />
        ) : (
          <>
            <div className="team__copy">
              <TeamIntro bodyClassName={bodyClassName} body={body} eyebrow={eyebrow} title={title} />
            </div>
            {groups.map((group) => (
              <div className="team__mobile-group" key={group.id}>
                <h3 className={`team__group-label ${bodyClassName}`}>{group.label}</h3>
                <MemberCarousel
                  bodyClassName={bodyClassName}
                  detailsLabel={detailsLabel}
                  label={group.label}
                  people={members.filter((member) => member.group === group.id)}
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
