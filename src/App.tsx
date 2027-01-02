import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import {
  categories,
  comingSoon,
  levels,
  profile,
  skills,
  type Level,
  type Project,
} from './data/projects'
import PixelCharacter from './components/PixelCharacter'
import ProjectModal from './components/ProjectModal'
import { playJump, playStep, unlockSfx } from './sfx'

// Ukuran dunia game (dalam piksel dunia)
const LEVEL_W = 1040
const END_PAD = 340
const WALK_SPEED = 560 // px per detik saat tombol panah ditahan
const WHEEL_FACTOR = 2.2 // px dunia per 1 px roda mouse
const STEP_INTERVAL = 300 // ms jarak antar bunyi langkah
const PIPE_HEIGHT = 56
const GRAVITY = 2200
const JUMP_VEL = 680

const FLOWER_COLORS = ['#ff6b8b', '#ffb52e', '#7c5cff', '#ff8c42', '#2ec4b6']

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function waLink(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  const intl = digits.startsWith('0') ? `62${digits.slice(1)}` : digits
  return `https://wa.me/${intl}`
}

function mailLink(email: string) {
  return email ? `mailto:${email}` : ''
}

function charScreenX(vw: number) {
  return Math.round(clamp(vw * 0.2, 86, 250))
}

// Kategori "padat" = punya 2 proyek atau lebih, jadi perlu cara pindah proyek.
function denseCategoryIdForLevel(levelIndex: number): string | null {
  const level = levels[levelIndex]
  if (!level) return null
  if (level.kind !== 'projects' && level.kind !== 'bonus') return null
  const category = categories.find((c) => c.id === level.categoryId)
  if (!category || category.projects.length < 2) return null
  return category.id
}

function WarpPipe({ active }: { active?: boolean }) {
  return (
    <svg
      className={`warp-pipe-svg${active ? ' is-active' : ''}`}
      viewBox="0 0 84 56"
      width="84"
      height="56"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="80" height="18" fill="#2fb544" stroke="#1b1436" strokeWidth="3" />
      <rect x="12" y="20" width="60" height="34" fill="#2fb544" stroke="#1b1436" strokeWidth="3" />
      <rect x="18" y="22" width="10" height="30" fill="#7fe07f" />
      <rect x="14" y="8" width="52" height="6" fill="#7fe07f" />
      <rect x="46" y="22" width="18" height="30" fill="#1e8a33" opacity="0.45" />
    </svg>
  )
}

function PixelFlower({ color }: { color: string }) {
  const petals = [
    [4, 0],
    [0, 4],
    [8, 4],
    [4, 8],
  ]
  return (
    <svg viewBox="0 0 16 16" width="30" height="30" aria-hidden="true" shapeRendering="crispEdges">
      {petals.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill={color} />
      ))}
      <rect x="4" y="4" width="8" height="8" fill={color} />
      <rect x="4" y="4" width="4" height="4" fill="#ffe066" />
      <rect x="8" y="8" width="4" height="4" fill="#1b1436" opacity="0.25" />
    </svg>
  )
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [selected, setSelected] = useState<{ project: Project; categoryTitle: string } | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [projectIndex, setProjectIndex] = useState<Record<string, number>>({})
  const [warpPhase, setWarpPhase] = useState<'idle' | 'climb' | 'rise' | 'sink' | 'ropeDown'>('idle')
  const [onPipe, setOnPipe] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Nomor level (zona bonus tidak dapat nomor)
  const numbering: (number | null)[] = []
  let counter = 0
  for (const level of levels) numbering.push(level.bonus ? null : ++counter)
  const totalLevels = counter
  const trackWidth = levels.length * LEVEL_W + END_PAD

  const stageRef = useRef<HTMLDivElement>(null)
  const worldRef = useRef<HTMLDivElement>(null)
  const cloudsRef = useRef<HTMLDivElement>(null)
  const mountainsRef = useRef<HTMLDivElement>(null)
  const hillsRef = useRef<HTMLDivElement>(null)
  const charWrapRef = useRef<HTMLDivElement>(null)
  const charInnerRef = useRef<HTMLDivElement>(null)
  const charSvgRef = useRef<SVGSVGElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)

  const lo = useRef({ current: 0, target: 0, left: false, right: false })
  const activeRef = useRef(0)
  const walkingRef = useRef(false)
  const lastStepRef = useRef(0)
  const selectedRef = useRef(false)
  const dragRef = useRef<{ id: number; startX: number; startTarget: number } | null>(null)
  const downAtRef = useRef(0)
  const projectIndexRef = useRef<Record<string, number>>({})
  const warpPhaseRef = useRef<'idle' | 'climb' | 'rise' | 'sink' | 'ropeDown'>('idle')
  const charYRef = useRef(0)
  const charVYRef = useRef(0)
  const onGroundRef = useRef(true)
  const onPipeRef = useRef(false)
  const lastOnPipeSyncRef = useRef(false)
  const warpTimersRef = useRef<number[]>([])
  const warpDirRef = useRef<1 | -1>(1)

  useEffect(() => {
    selectedRef.current = selected !== null
  }, [selected])

  // Bersihkan timer warp saat komponen dilepas.
  useEffect(() => {
    return () => {
      warpTimersRef.current.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  // Tutup peta level saat klik di luar atau tekan Esc
  useEffect(() => {
    if (!menuOpen) return
    const onDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onEsc)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onEsc)
    }
  }, [menuOpen])

  const jumpToLevel = useCallback(
    (index: number) => {
      const travel = Math.max(1, trackWidth - window.innerWidth)
      const next = clamp((index * LEVEL_W) / travel, 0, 1)
      lo.current.target = next
    },
    [trackWidth],
  )

  const jump = useCallback(() => {
    if (selectedRef.current || warpPhaseRef.current !== 'idle') return
    if (!onGroundRef.current && !onPipeRef.current) return
    unlockSfx()
    playJump()
    charVYRef.current = JUMP_VEL
    onGroundRef.current = false
    onPipeRef.current = false
  }, [])

  // Pipa warp: animasi tali. ▲: karakter naik tali ke atas, lalu muncul dari bawah pipa naik ke atas pipa.
  // ▼: karakter turun masuk pipa, lalu muncul dari atas memakai tali turun ke atas pipa.
  const warpProject = useCallback((dir: 1 | -1) => {
    if (warpPhaseRef.current !== 'idle') return
    const categoryId = denseCategoryIdForLevel(activeRef.current)
    if (!categoryId) return
    const category = categories.find((item) => item.id === categoryId)
    if (!category || category.projects.length < 2) return
    const current = projectIndexRef.current[categoryId] ?? 0
    const next = (current + dir + category.projects.length) % category.projects.length
    if (next === current) return
    unlockSfx()
    playJump()
    warpDirRef.current = dir
    const isUp = dir === 1
    const phase1: 'climb' | 'sink' = isUp ? 'climb' : 'sink'
    const phase2: 'rise' | 'ropeDown' = isUp ? 'rise' : 'ropeDown'
    const dur1 = isUp ? 450 : 400
    const dur2 = isUp ? 400 : 450
    warpPhaseRef.current = phase1
    setWarpPhase(phase1)
    const t1 = window.setTimeout(() => {
      const updated = { ...projectIndexRef.current, [categoryId]: next }
      projectIndexRef.current = updated
      setProjectIndex(updated)
      warpPhaseRef.current = phase2
      setWarpPhase(phase2)
      const t2 = window.setTimeout(() => {
        warpPhaseRef.current = 'idle'
        setWarpPhase('idle')
      }, dur2)
      warpTimersRef.current.push(t2)
    }, dur1)
    warpTimersRef.current.push(t1)
  }, [])

  // Game loop: gerakan, kamera, parallax, level aktif
  useEffect(() => {
    let raf = 0
    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const vw = window.innerWidth
      const travel = Math.max(1, trackWidth - vw)
      const state = lo.current

      const dir =
        selectedRef.current || warpPhaseRef.current !== 'idle'
          ? 0
          : (state.right ? 1 : 0) - (state.left ? 1 : 0)
      if (dir !== 0) {
        state.target = clamp(state.target + (dir * WALK_SPEED * dt) / travel, 0, 1)
      }

      const diff = state.target - state.current
      state.current += diff * Math.min(1, dt * 9)
      if (Math.abs(diff) < 0.00005) state.current = state.target

      const cameraX = state.current * travel
      if (worldRef.current) worldRef.current.style.transform = `translate3d(${-cameraX}px, 0, 0)`
      if (cloudsRef.current) cloudsRef.current.style.backgroundPositionX = `${-cameraX * 0.16}px`
      if (mountainsRef.current) mountainsRef.current.style.backgroundPositionX = `${-cameraX * 0.3}px`
      if (hillsRef.current) hillsRef.current.style.backgroundPositionX = `${-cameraX * 0.58}px`
      if (barRef.current) barRef.current.style.width = `${state.current * 100}%`

      const charX = cameraX + charScreenX(vw)
      const idx = clamp(Math.floor(charX / LEVEL_W), 0, levels.length - 1)

      // Fisika vertikal: gravitasi, lompat, dan berdiri di atas pipa.
      const dense = denseCategoryIdForLevel(idx) !== null
      let overPipe = false
      if (dense) {
        const pipeOffset = Math.round(vw * 0.14)
        const pipeLeft = idx * LEVEL_W + pipeOffset
        const pipeRight = pipeLeft + 84
        const charW = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--char-w')) || 64
        const charLeft = charX - charW / 2
        const charRight = charX + charW / 2
        overPipe = charRight > pipeLeft && charLeft < pipeRight
      }

      if (warpPhaseRef.current !== 'idle' || selectedRef.current) {
        // Selama warp, karakter tetap di atas pipa (agar tombol ▼▲ tetap ada).
        charYRef.current = selectedRef.current ? 0 : PIPE_HEIGHT
        charVYRef.current = 0
        onGroundRef.current = false
        onPipeRef.current = !selectedRef.current && dense
      } else {
        const prevY = charYRef.current
        charVYRef.current -= GRAVITY * dt
        charYRef.current += charVYRef.current * dt
        if (charYRef.current <= 0) {
          charYRef.current = 0
          charVYRef.current = 0
          onGroundRef.current = true
          onPipeRef.current = false
        } else if (charVYRef.current <= 0 && overPipe && prevY >= PIPE_HEIGHT && charYRef.current <= PIPE_HEIGHT) {
          charYRef.current = PIPE_HEIGHT
          charVYRef.current = 0
          onPipeRef.current = true
          onGroundRef.current = false
        } else if (onPipeRef.current && !overPipe) {
          onPipeRef.current = false
        }
      }

      if (charWrapRef.current) {
        charWrapRef.current.style.left = `${charX}px`
        charWrapRef.current.style.bottom = `calc(var(--ground) - 2px + ${charYRef.current}px)`
      }

      const moving = Math.abs(diff) > 0.0002 || dir !== 0
      if (moving !== walkingRef.current) {
        walkingRef.current = moving
        charSvgRef.current?.classList.toggle('is-walking', moving)
      }
      if (moving && now - lastStepRef.current >= STEP_INTERVAL) {
        lastStepRef.current = now
        playStep()
      }

      if (idx !== activeRef.current) {
        activeRef.current = idx
        setActiveIndex(idx)
      }

      // Panah pindah proyek hanya muncul saat karakter berdiri di atas pipa.
      if (onPipeRef.current !== lastOnPipeSyncRef.current) {
        lastOnPipeSyncRef.current = onPipeRef.current
        setOnPipe(onPipeRef.current)
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [trackWidth])

  // Roda mouse / trackpad, keyboard, dan bersihkan tombol saat blur
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const onWheel = (event: WheelEvent) => {
      if (selectedRef.current || warpPhaseRef.current !== 'idle') return
      // Biarkan papan proyek/skill yang bisa digulir menangani roda mouse sendiri,
      // supaya pengunjung bisa menggulir daftar proyek tanpa menggerakkan dunia.
      const target = event.target as HTMLElement | null
      if (target?.closest('.project-list, .board, .skills-board, .project-list-body')) return
      event.preventDefault()
      const travel = Math.max(1, trackWidth - window.innerWidth)
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
      lo.current.target = clamp(
        lo.current.target + (delta * WHEEL_FACTOR) / travel,
        0,
        1,
      )
    }

    const isTyping = (target: EventTarget | null) => {
      const tag = (target as HTMLElement | null)?.tagName
      return tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA'
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (selectedRef.current || isTyping(event.target)) return
      switch (event.key) {
        case 'ArrowRight':
        case 'd':
        case 'D':
          lo.current.right = true
          event.preventDefault()
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          lo.current.left = true
          event.preventDefault()
          break
        case ' ':
        case 'Spacebar':
          jump()
          event.preventDefault()
          break
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (denseCategoryIdForLevel(activeRef.current) && onPipeRef.current) warpProject(1)
          else jump()
          event.preventDefault()
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          if (denseCategoryIdForLevel(activeRef.current) && onPipeRef.current) {
            warpProject(-1)
            event.preventDefault()
          }
          break
      }
    }

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
        lo.current.right = false
      }
      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
        lo.current.left = false
      }
    }

    const clearKeys = () => {
      lo.current.left = false
      lo.current.right = false
    }

    stage.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearKeys)
    return () => {
      stage.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [jump, warpProject, trackWidth])

  // Geser layar (pointer / sentuhan)
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (selectedRef.current || warpPhaseRef.current !== 'idle') return
    unlockSfx()
    const target = event.target as HTMLElement
    if (target.closest('button, a, select')) return
    // Jangan geser dunia saat pengunjung menyentuh/menggulir papan proyek atau skill.
    if (target.closest('.project-list, .board, .skills-board, .project-list-body')) return
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startTarget: lo.current.target,
    }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    const travel = Math.max(1, trackWidth - window.innerWidth)
    const dx = event.clientX - drag.startX
    lo.current.target = clamp(drag.startTarget - dx / travel, 0, 1)
  }

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.id === event.pointerId) dragRef.current = null
  }

  const holdControl = (dir: 'left' | 'right', down: boolean) => {
    if (down) {
      downAtRef.current = performance.now()
      lo.current[dir] = true
      return
    }
    lo.current[dir] = false
    // Ketukan singkat tetap menggerakkan karakter sedikit.
    if (performance.now() - downAtRef.current < 180) {
      const travel = Math.max(1, trackWidth - window.innerWidth)
      lo.current.target = clamp(
        lo.current.target + ((dir === 'right' ? 1 : -1) * 140) / travel,
        0,
        1,
      )
    }
  }

  const openProject = (project: Project, categoryTitle: string) =>
    setSelected({ project, categoryTitle })

  const closeModal = useCallback(() => setSelected(null), [])

  const contactItems = [
    {
      label: 'Email',
      value: profile.contact.email,
      href: mailLink(profile.contact.email),
      display: profile.contact.email,
      hint: 'Ganti dengan alamat email asli.',
    },
    {
      label: 'WhatsApp',
      value: profile.contact.whatsapp,
      href: waLink(profile.contact.whatsapp),
      display: profile.contact.whatsapp,
      hint: 'Ganti dengan nomor WhatsApp asli.',
    },
    {
      label: 'GitHub',
      value: profile.contact.github,
      href: profile.contact.github,
      display: profile.contact.github.replace(/^https?:\/\/(www\.)?github\.com\//i, '@'),
      hint: 'Ganti dengan alamat profil GitHub asli.',
    },
  ]

  const renderProjects = (categoryId: string | undefined) => {
    const category = categories.find((item) => item.id === categoryId)
    if (!category) return null
    if (category.projects.length === 0) {
      return (
        <div className="empty-slot board">
          <span className="empty-icon" aria-hidden="true">
            +
          </span>
          <div>
            <h3>{comingSoon.title}</h3>
            <p>{comingSoon.text}</p>
          </div>
        </div>
      )
    }

    // Kategori padat: satu proyek tampil, pindah proyek lewat pipa warp.
    if (category.projects.length >= 2) {
      const index = (projectIndex[category.id] ?? 0) % category.projects.length
      const project = category.projects[index]
      return (
        <div className="project-warp-wrap">
          <div className="project-list-meta" aria-live="polite">
            <span className="project-count">
              Proyek {index + 1}/{category.projects.length}
            </span>
            <span className="project-warp-hint">▲ masuk pipa · ▼ kembali</span>
          </div>
          <div className="warp-dots" aria-hidden="true">
            {category.projects.map((item, dotIndex) => (
              <span key={item.id} className={dotIndex === index ? 'is-active' : ''} />
            ))}
          </div>
          <button
            key={project.id}
            type="button"
            className="project-card board warp-card"
            onClick={() => openProject(project, category.title)}
            aria-label={`Buka detail ${project.title} (${index + 1} dari ${category.projects.length})`}
          >
            <span className="project-thumb">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              {project.placeholder && <span className="badge">Data contoh</span>}
            </span>
            <span className="project-info">
              <span className="project-title">{project.title}</span>
              <span className="project-summary">{project.summary}</span>
              <span className="card-cta">Buka detail ▶</span>
            </span>
          </button>
        </div>
      )
    }

    // Kategori dengan satu proyek: papan biasa.
    const project = category.projects[0]
    return (
      <div className="project-list-wrap">
        <div className="project-list-meta" aria-live="polite">
          <span className="project-count">{category.projects.length} proyek</span>
        </div>
        <div className="project-list-body">
          <div className="project-list">
            <button
              type="button"
              className="project-card board"
              onClick={() => openProject(project, category.title)}
              aria-label={`Buka detail ${project.title}`}
            >
              <span className="project-thumb">
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                {project.placeholder && <span className="badge">Data contoh</span>}
              </span>
              <span className="project-info">
                <span className="project-title">{project.title}</span>
                <span className="project-summary">{project.summary}</span>
                <span className="card-cta">Buka detail ▶</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  const renderLevelBody = (level: Level) => {
    if (level.kind === 'intro') {
      return (
        <div className="intro-board board">
          <p className="intro-role">{profile.role}</p>
          <p className="intro-text">{profile.intro}</p>
          <p className="intro-text">{profile.about}</p>
          <ul className="chips">
            <li>Asal: {profile.birthplace}</li>
            <li>Lahir: {profile.birthDate}</li>
          </ul>
          <div className="mini-stats">
            <div className="stat">
              <b>{categories.length}</b>
              <span>kategori proyek</span>
            </div>
            <div className="stat">
              <b>{categories.reduce((total, item) => total + item.projects.length, 0)}</b>
              <span>proyek tercatat</span>
            </div>
          </div>
          <button type="button" className="btn-game" onClick={() => jumpToLevel(1)}>
            Mulai petualangan ▶
          </button>
        </div>
      )
    }

    if (level.kind === 'skills') {
      return (
        <div className="skills-board board">
          <div className="skills-plot" role="list" aria-label="Daftar kemampuan">
            {[100, 75, 50, 25].map((mark) => (
              <div
                key={mark}
                className="skill-line"
                style={{ bottom: `${70 + (mark / 100) * 100}px` }}
                aria-hidden="true"
              >
                <span>{mark}</span>
              </div>
            ))}
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="plant"
                role="listitem"
                style={{ '--sway-delay': `${index * 0.4}s` } as CSSProperties}
                title={`${skill.name}: ${skill.level} dari 100`}
              >
                <span className="plant-value">{skill.level}</span>
                <span className="plant-flower">
                  <PixelFlower color={FLOWER_COLORS[index % FLOWER_COLORS.length]} />
                </span>
                <span
                  className="plant-stem"
                  style={{ height: `${8 + (clamp(skill.level, 0, 100) / 100) * 100}px` }}
                >
                  <span className="leaf leaf-a" />
                  <span className="leaf leaf-b" />
                </span>
                <span className="plant-pot" />
                <span className="plant-label">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (level.kind === 'projects' || level.kind === 'bonus') {
      return renderProjects(level.categoryId)
    }

    return (
      <div className="contact-board board">
        <p className="contact-lead">
          Saya terbuka untuk proyek baru, kolaborasi, atau sekadar berdiskusi. Silakan hubungi
          lewat salah satu kanal berikut.
        </p>
        <div className="contact-list">
          {contactItems.map((contact) => (
            <div key={contact.label} className="contact-item">
              <span className="contact-label">{contact.label}</span>
              {contact.href ? (
                <a
                  className="contact-value"
                  href={contact.href}
                  target={contact.label === 'Email' ? undefined : '_blank'}
                  rel={contact.label === 'Email' ? undefined : 'noreferrer noopener'}
                >
                  {contact.display}
                </a>
              ) : (
                <>
                  <span className="contact-empty">Belum diisi</span>
                  <span className="contact-hint">{contact.hint}</span>
                </>
              )}
            </div>
          ))}
        </div>
        <p className="thanks">Terima kasih sudah bermain sampai Level terakhir!</p>
        <button type="button" className="btn-game alt" onClick={() => jumpToLevel(0)}>
          ↺ Kembali ke awal
        </button>
      </div>
    )
  }

  const activeLevel = levels[activeIndex]
  const activeIsDense = denseCategoryIdForLevel(activeIndex) !== null

  return (
    <div className="game">
      <header className="hud">
        <div className="hud-brand">
          <span className="hud-logo" aria-hidden="true">
            AI
          </span>
          <span className="hud-name">{profile.name}</span>
        </div>
        <div className="hud-level" aria-live="polite">
          <span className="hud-chip">
            {numbering[activeIndex] ? `Level ${numbering[activeIndex]}/${totalLevels}` : 'Bonus'}
          </span>
          <span className="hud-title">{activeLevel.title}</span>
        </div>
        <div className="hud-right">
          <div className="hud-progress" aria-hidden="true">
            <span ref={barRef} />
          </div>
          <div className="level-picker" ref={menuRef}>
            <button
              type="button"
              className={`level-trigger${menuOpen ? ' is-open' : ''}`}
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              aria-label="Peta level: pilih level tujuan"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="level-trigger-icon" aria-hidden="true">
                🗺️
              </span>
              <span className="level-trigger-text">Peta</span>
              <span className="level-trigger-caret" aria-hidden="true">
                ▾
              </span>
            </button>
            {menuOpen && (
              <div className="level-menu" role="listbox" aria-label="Daftar level">
                <p className="level-menu-head">Pilih Tujuan</p>
                <div className="level-menu-list">
                  {levels.map((level, index) => {
                    const num = numbering[index]
                    const isActive = index === activeIndex
                    const isDone = index < activeIndex
                    return (
                      <button
                        key={level.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`level-item${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                        onClick={() => {
                          setMenuOpen(false)
                          jumpToLevel(index)
                        }}
                      >
                        <span className="level-item-icon" aria-hidden="true">
                          {level.icon}
                        </span>
                        <span className="level-item-text">
                          <span className="level-item-no">
                            {num ? `Level ${num}` : 'Bonus'}
                          </span>
                          <span className="level-item-name">{level.title}</span>
                        </span>
                        <span className="level-item-mark" aria-hidden="true">
                          {isActive ? '📍' : isDone ? '✓' : ''}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div
        className="stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div className="sun" aria-hidden="true" />
        <div className="layer layer-clouds" ref={cloudsRef} aria-hidden="true" />
        <div className="layer layer-mountains" ref={mountainsRef} aria-hidden="true" />
        <div className="layer layer-hills" ref={hillsRef} aria-hidden="true" />
        <div className="ground" aria-hidden="true" />

        <div className="world" ref={worldRef}>
          {levels.map((level, index) => {
            const num = numbering[index]
            return (
              <section
                key={level.id}
                className="zone"
                style={{ left: index * LEVEL_W, width: LEVEL_W }}
                aria-label={num ? `Level ${num}: ${level.title}` : `Bonus: ${level.title}`}
              >
                <span className="coin coin-1" aria-hidden="true" />
                <span className="coin coin-2" aria-hidden="true" />
                {denseCategoryIdForLevel(index) && (
                  <button
                    type="button"
                    className={`zone-pipe${warpPhase !== 'idle' ? ' is-active' : ''}`}
                    aria-label="Masuk pipa: proyek berikutnya"
                    onClick={() => warpProject(1)}
                  >
                    <WarpPipe active={warpPhase !== 'idle'} />
                  </button>
                )}
                <div className="zone-inner">
                  <header className="zone-head">
                    <span className="zone-badge">{num ? `Level ${num}` : 'Bonus'}</span>
                    <h2>{level.heading}</h2>
                    <p>{level.subtitle}</p>
                  </header>
                  <div className="zone-body">{renderLevelBody(level)}</div>
                </div>
              </section>
            )
          })}

          <div className="char-wrap" ref={charWrapRef}>
            {(warpPhase === 'climb' || warpPhase === 'ropeDown') && (
              <div className="warp-rope" aria-hidden="true" />
            )}
            <div
              className={`char-inner${warpPhase === 'climb' ? ' is-climbing' : ''}${
                warpPhase === 'rise' ? ' is-rising' : ''
              }${warpPhase === 'sink' ? ' is-sinking' : ''}${
                warpPhase === 'ropeDown' ? ' is-rope-descending' : ''
              }`}
              ref={charInnerRef}
            >
              <span className="char-shadow" aria-hidden="true" />
              <PixelCharacter svgRef={charSvgRef} />
            </div>
          </div>
        </div>
      </div>

      <div className="controls">
        <p className="hint">
          {activeIsDense ? (
            onPipe ? (
              <>
                <span className="hint-desktop">
                  Tekan ▲ untuk masuk pipa (proyek berikutnya) · ▼ untuk proyek sebelumnya
                </span>
                <span className="hint-mobile">Tekan ▲/▼ untuk pindah proyek lewat pipa</span>
              </>
            ) : (
              <>
                <span className="hint-desktop">Lompat ke atas pipa hijau untuk pindah proyek</span>
                <span className="hint-mobile">Lompat ke pipa untuk pindah proyek</span>
              </>
            )
          ) : (
            <>
              <span className="hint-desktop">
                Scroll atau tekan ← → untuk jalan · Spasi untuk lompat
              </span>
              <span className="hint-mobile">Geser layar atau tekan ▶ untuk maju</span>
            </>
          )}
        </p>
        <div className="control-buttons">
          <button
            type="button"
            className="ctrl"
            aria-label="Jalan mundur"
            onPointerDown={(event) => {
              event.preventDefault()
              holdControl('left', true)
            }}
            onPointerUp={() => holdControl('left', false)}
            onPointerLeave={() => holdControl('left', false)}
            onPointerCancel={() => holdControl('left', false)}
          >
            ◀
          </button>
          {activeIsDense && onPipe ? (
            <>
              <button
                type="button"
                className="ctrl pipe-btn"
                aria-label="Proyek sebelumnya lewat pipa"
                onClick={() => warpProject(-1)}
              >
                ▼
              </button>
              <button
                type="button"
                className="ctrl jump pipe-btn"
                aria-label="Proyek berikutnya lewat pipa"
                onClick={() => warpProject(1)}
              >
                ▲
              </button>
            </>
          ) : (
            <button type="button" className="ctrl jump" aria-label="Lompat" onClick={jump}>
              ▲
            </button>
          )}
          <button
            type="button"
            className="ctrl"
            aria-label="Jalan maju"
            onPointerDown={(event) => {
              event.preventDefault()
              holdControl('right', true)
            }}
            onPointerUp={() => holdControl('right', false)}
            onPointerLeave={() => holdControl('right', false)}
            onPointerCancel={() => holdControl('right', false)}
          >
            ▶
          </button>
        </div>
      </div>

      {selected && (
        <ProjectModal
          project={selected.project}
          categoryTitle={selected.categoryTitle}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
