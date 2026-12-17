import {
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import qrcode from "qrcode-generator"
import { Link, useNavigate } from "react-router"
import ContactDevice from "./ContactDevice"
import ProjectSection from "./ProjectSection"
import { assetUrl } from "./assets"
import {
  KEYBOARD_PRESS_IMPULSE,
  POINTER_FRAME_MS,
  keyboardMatOffset,
  stepKeyboardPress,
  stepKeyboardTilt,
} from "./keyboardMotion"
import {
  type KeyWeight,
  isSoundEnabled,
  playKeyHover,
  playKeyTap,
  playShiftChime,
  setSoundEnabled,
} from "./keySound"
import {
  isProjectKey,
  PROJECT_COLLECTIONS,
  projectCollectionPath,
} from "./projectCollections"

const assetPathPrefix = "/assets"
const imgCuttingMat = assetUrl("cutting-mat.svg")
const imgGroup1171275350 = `${assetPathPrefix}/b5033.png`
const imgUnion = `${assetPathPrefix}/eefa4.png`
const imgUnion1 = `${assetPathPrefix}/cce8f.png`
const imgNotMyPobla2 = `${assetPathPrefix}/6f5ed.png`
const imgUnion2 = `${assetPathPrefix}/7b70e.png`
const imgNotMyPobla4 = `${assetPathPrefix}/7c63a.png`
const imgUnion3 = `${assetPathPrefix}/12390.png`
const imgUnion6 = `${assetPathPrefix}/923b0.png`
const imgUnion7 = `${assetPathPrefix}/7561f.png`
const imgNotMyPobla6 = `${assetPathPrefix}/3600c.png`
const imgUnion8 = `${assetPathPrefix}/9f985.png`
const imgUnion9 = `${assetPathPrefix}/922a3.png`
const imgNotMyPobla8 = `${assetPathPrefix}/909b8.png`
const imgFrame1597880616 = `${assetPathPrefix}/81b74.png`
const imgUnion20 = `${assetPathPrefix}/31d2f.png`
const imgUnion21 = `${assetPathPrefix}/66ade.png`
const imgFrame1597880619 = `${assetPathPrefix}/f531b.png`
const imgFrame1597880620 = `${assetPathPrefix}/059c5.png`
const imgRectangle6883 = `${assetPathPrefix}/75bea.png`
const imgFrame1597880621 = `${assetPathPrefix}/f78e1.png`
const imgInstagramPost17 = `${assetPathPrefix}/24387.png`
const imgUnion33 = `${assetPathPrefix}/2aee8.png`
const imgGroup1171275351 = `${assetPathPrefix}/a605b.png`
const contactPortrait = assetUrl("contact-portrait.jpg")
const imgPangramatika = assetUrl("pangramatika.png")
const imgPaanoFlat = assetUrl("paano-ka-mamamatay.png")
const imgSansFlat = assetUrl("sans-spirit.png")
const imgChuneFlat = assetUrl("chune.png")
const imgKeyboardUnderplate = assetUrl("24531.svg")
const imgRectangle6885 = assetUrl("fd708.svg")
const imgVector80 = `${assetPathPrefix}/d7389.svg`
const imgChuneAccent = `${assetPathPrefix}/chune-accent.svg`
const imgVector81 = `${assetPathPrefix}/abd6b.svg`
const imgVector82 = `${assetPathPrefix}/6daca.svg`
const imgRectangle6879 = `${assetPathPrefix}/38456.svg`
const imgGroup1171274955 = `${assetPathPrefix}/cd2a2.svg`
const imgGroup140 = `${assetPathPrefix}/99046.svg`
const imgBubble = `${assetPathPrefix}/93819.svg`
const imgFizz = `${assetPathPrefix}/98151.svg`
const imgFrame156 = `${assetPathPrefix}/98336.svg`
const imgGroup132 = `${assetPathPrefix}/d968c.svg`
const imgGroup133 = `${assetPathPrefix}/62825.svg`
const imgIlovespirit = `${assetPathPrefix}/45b73.svg`
const imgGroup1171274933 = `${assetPathPrefix}/30f63.svg`
const imgGroup1171274958 = `${assetPathPrefix}/ec20d.svg`
const imgGroup175 = `${assetPathPrefix}/e39e3.svg`
const imgGroup176 = `${assetPathPrefix}/21558.svg`
const imgRectangle6882 = `${assetPathPrefix}/a284b.svg`
const imgGroup1171275146 = `${assetPathPrefix}/9563e.svg`
const imgGroup1171275144 = `${assetPathPrefix}/61fb1.svg`
const imgGroup1171275147 = `${assetPathPrefix}/25064.svg`
const imgGroup1171275145 = `${assetPathPrefix}/75ec9.svg`
const imgGroup1171275219 = `${assetPathPrefix}/ecc12.svg`
const imgGroup1171275252 = `${assetPathPrefix}/ca48a.svg`
const imgNotMyPobla1 = `${assetPathPrefix}/c4cc3.svg`
const imgGroup1171275240 = `${assetPathPrefix}/82e76.svg`
const imgNotMyPobla3 = `${assetPathPrefix}/a880f.svg`
const imgUnion4 = `${assetPathPrefix}/3e79c.svg`
const imgUnion5 = `${assetPathPrefix}/3f2b5.svg`
const imgNotMyPobla5 = `${assetPathPrefix}/3e17c.svg`
const imgGroup1171275241 = `${assetPathPrefix}/a0121.svg`
const imgNotMyPobla7 = `${assetPathPrefix}/24454.svg`
const imgUnion10 = `${assetPathPrefix}/3e1f3.svg`
const imgUnion11 = `${assetPathPrefix}/b24ab.svg`
const imgUnion12 = `${assetPathPrefix}/3f0ce.svg`
const imgUnion13 = `${assetPathPrefix}/3c012.svg`
const imgUnion14 = `${assetPathPrefix}/05c30.svg`
const imgUnion15 = `${assetPathPrefix}/00fda.svg`
const imgUnion16 = `${assetPathPrefix}/ed358.svg`
const imgUnion17 = `${assetPathPrefix}/1e702.svg`
const imgRectangle6881 = `${assetPathPrefix}/726a7.svg`
const imgGroup1171275057 = `${assetPathPrefix}/0375f.svg`
const imgGroup1171275190 = `${assetPathPrefix}/83c82.svg`
const imgFizz1 = `${assetPathPrefix}/31b07.svg`
const imgUnion18 = `${assetPathPrefix}/7ef76.svg`
const imgUnion19 = `${assetPathPrefix}/c2feb.svg`
const imgSansClub = `${assetPathPrefix}/d5c15.svg`
const imgGroup1171275192 = `${assetPathPrefix}/ae7fb.svg`
const imgIlovespirit1 = `${assetPathPrefix}/4db33.svg`
const imgFizz2 = `${assetPathPrefix}/ba6f3.svg`
const imgGroup1171275195 = `${assetPathPrefix}/c84d3.svg`
const imgGroup1171275194 = `${assetPathPrefix}/a246d.svg`
const imgGroup1171275193 = `${assetPathPrefix}/c9bb2.svg`
const imgFrame157 = `${assetPathPrefix}/2a99f.svg`
const imgNonAlcohol = `${assetPathPrefix}/38814.svg`
const imgGroup134 = `${assetPathPrefix}/21060.svg`
const imgGroup135 = `${assetPathPrefix}/e714f.svg`
const imgFrame158 = `${assetPathPrefix}/604dd.svg`
const imgGroup1171275200 = `${assetPathPrefix}/4e7c7.svg`
const imgForUseExclusivelyInInterweave = `${assetPathPrefix}/6c613.svg`
const imgUnion22 = `${assetPathPrefix}/b94ea.svg`
const imgForUseExclusivelyInInterweave1 = `${assetPathPrefix}/34974.svg`
const imgUnion23 = `${assetPathPrefix}/421d9.svg`
const imgGroup19 = `${assetPathPrefix}/08031.svg`
const imgGroup21 = `${assetPathPrefix}/39c38.svg`
const imgGroup25 = `${assetPathPrefix}/9b8f6.svg`
const imgGroup27 = `${assetPathPrefix}/bed6a.svg`
const imgGroup31 = `${assetPathPrefix}/015ee.svg`
const imgGroup37 = `${assetPathPrefix}/4485e.svg`
const imgRectangle192 = `${assetPathPrefix}/6990f.svg`
const imgGroup1171275148 = `${assetPathPrefix}/a0185.svg`
const imgGroup1171275149 = `${assetPathPrefix}/95947.svg`
const imgGroup1171275150 = `${assetPathPrefix}/0a5b1.svg`
const imgGroup1171275151 = `${assetPathPrefix}/34634.svg`
const imgGroup1171275152 = `${assetPathPrefix}/35ea7.svg`
const imgGroup1171275143 = `${assetPathPrefix}/4dbe5.svg`
const imgGroup1171275141 = `${assetPathPrefix}/5438a.svg`
const imgGroup1171275139 = `${assetPathPrefix}/7e641.svg`
const imgGroup1171275142 = `${assetPathPrefix}/4d1ce.svg`
const imgGroup1171275140 = `${assetPathPrefix}/d920c.svg`
const imgUnion24 = `${assetPathPrefix}/6b52d.svg`
const imgUnion25 = `${assetPathPrefix}/eca05.svg`
const imgUnion26 = `${assetPathPrefix}/86037.svg`
const imgUnion27 = `${assetPathPrefix}/b6b90.svg`
const imgUnion28 = `${assetPathPrefix}/5ec37.svg`
const imgUnion29 = `${assetPathPrefix}/b7910.svg`
const imgRectangle189 = `${assetPathPrefix}/415f7.svg`
const imgGroup136 = `${assetPathPrefix}/348d6.svg`
const imgUnion30 = `${assetPathPrefix}/c1484.svg`
const imgUnion31 = `${assetPathPrefix}/20a76.svg`
const imgUnion32 = `${assetPathPrefix}/c6f02.svg`
const imgGroup1171275153 = `${assetPathPrefix}/a6b9b.svg`
const imgGroup1171275169 = `${assetPathPrefix}/0a0de.svg`
const imgGroup1171275168 = `${assetPathPrefix}/9c143.svg`
const imgGroup1171275167 = `${assetPathPrefix}/86af1.svg`
const imgGroup1171275166 = `${assetPathPrefix}/a52ad.svg`
const imgGroup1171275165 = `${assetPathPrefix}/4d6f3.svg`
const imgGroup1171275090 = `${assetPathPrefix}/f31d7.svg`
const imgGroup1171275253 = `${assetPathPrefix}/b33c8.svg`
const imgRectangle6884 = `${assetPathPrefix}/4646e.svg`
const imgGroup20 = `${assetPathPrefix}/98cff.svg`
const imgGroup22 = `${assetPathPrefix}/f17ee.svg`
const imgGroup23 = `${assetPathPrefix}/9bf5e.svg`
const imgGroup29 = `${assetPathPrefix}/cb842.svg`
const imgGroup32 = `${assetPathPrefix}/268d7.svg`
const imgGroup33 = `${assetPathPrefix}/362a2.svg`
const imgGroup35 = `${assetPathPrefix}/e060e.svg`
const imgGroup39 = `${assetPathPrefix}/5c662.svg`

type SectionName = "home" | "about" | "works" | "contact"

const SECTIONS: SectionName[] = ["home", "about", "works", "contact"]

const LANDING_NAV_KEYS = [
  { key: "home", label: "HOME", hint: undefined, description: "Go to home", href: "#home" },
  { key: "about", label: "ABOUT", hint: undefined, description: "Go to about", href: "#about" },
  { key: "works", label: "WORKS", hint: undefined, description: "Go to works", href: "#works" },
  { key: "left", label: "◀︎", hint: "PREV", description: "Previous section", href: undefined },
  { key: "up", label: "▲", hint: "TOP", description: "Back to top", href: "#home" },
  { key: "right", label: "▶︎", hint: "NEXT", description: "Next section", href: undefined },
] as const

// Keyboard geometry from the Figma frame (px, relative to hero centre).
const KEYBOARD_WIDTH = 1497.229
const KEYBOARD_HEIGHT = 640
const TOP_ROW = { width: 1331, height: 70, offsetX: -9.36, offsetY: -238.48 }
const TOP_ROW_GAP = 20
const TOP_ROW_LABEL_SIZE = 28
const TOP_ROW_LINK_SHARE = 223 / (TOP_ROW.width - 3 * TOP_ROW_GAP)
const TOP_ROW_CONTACT_SHARE = 1 - 3 * TOP_ROW_LINK_SHARE
const SHIFT_CENTER = { x: 471.8, y: -12.1 }
const LANDING_SCALE_LIMIT = 0.88
const CUTTING_MAT = { width: 1920, height: 1111, scale: 1.04 }
const BOARD_OUTLINE = { x: 0.39, y: 0.42, halfWidth: 715.91, halfHeight: 306.79, radius: 26.677 }

// These guide positions come from cutting-mat.svg, relative to the hero centre.
const MAT_GRID_STEP = 32 * CUTTING_MAT.scale
const MAT_GRID_ROW = (27.35 - CUTTING_MAT.height / 2) * CUTTING_MAT.scale
const MAT_DIAGONALS = [
  [365, 0, 67, 1111],
  [1275, 0, 164, 1111],
  [645, 0, 1756, 1111],
  [528, 1111, 1856, 755],
  [599, 0, 1710, 1111],
  [735, 0, 1846, 1111],
  [750, 0, 108.5, 1111],
  [263, 1111, 1856, 191.5],
].map(([x1, y1, x2, y2]) => {
  const length = Math.hypot(x2 - x1, y2 - y1)
  const nx = (y2 - y1) / length
  const ny = (x1 - x2) / length
  const offset = (nx * (CUTTING_MAT.width / 2 - x1) + ny * (CUTTING_MAT.height / 2 - y1)) * CUTTING_MAT.scale
  const center = nx * BOARD_OUTLINE.x + ny * BOARD_OUTLINE.y
  const { halfWidth, halfHeight, radius } = BOARD_OUTLINE
  const reach = Math.abs(nx) * (halfWidth - radius) + Math.abs(ny) * (halfHeight - radius) + radius
  return { offset, center, reach }
})

function scaleBetweenMatLines(preferred: number) {
  const gridGap = (offset: number, origin: number) => {
    const distance = offset - origin
    return Math.abs(distance - Math.round(distance / MAT_GRID_STEP) * MAT_GRID_STEP)
  }
  const clearance = (scale: number) => {
    const { x, y, halfWidth, halfHeight } = BOARD_OUTLINE
    let gap = Math.min(
      gridGap((x - halfWidth) * scale, 0),
      gridGap((x + halfWidth) * scale, 0),
      gridGap((y - halfHeight) * scale, MAT_GRID_ROW),
      gridGap((y + halfHeight) * scale, MAT_GRID_ROW),
    )
    for (const { offset, center, reach } of MAT_DIAGONALS) {
      gap = Math.min(gap, Math.abs(Math.abs(offset + center * scale) - reach * scale))
    }
    return gap
  }

  const desiredGap = 11
  let best = preferred
  let bestGap = clearance(best)
  if (bestGap >= desiredGap) return best

  // Keep the size close to its original fit and choose the smallest adjustment
  // that clears the guides. On tight viewports, use the best available gap.
  const minScale = preferred * 0.93
  const maxScale = Math.min(LANDING_SCALE_LIMIT, preferred * 1.052)
  for (let i = 0; i <= 80; i++) {
    const candidate = minScale + (maxScale - minScale) * (i / 80)
    const gap = clearance(candidate)
    if (
      (gap >= desiredGap && (bestGap < desiredGap || Math.abs(candidate - preferred) < Math.abs(best - preferred))) ||
      (bestGap < desiredGap && gap > bestGap)
    ) {
      best = candidate
      bestGap = gap
    }
  }
  return best
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const x = clamp01((value - edge0) / (edge1 - edge0))
  return x * x * (3 - 2 * x)
}
const approachDock = (top: number, dockTop: number) => {
  const distance = Math.max(0, top - dockTop)
  // Ease the last few pixels instead of stopping abruptly at the dock.
  const cushion = clamp01(distance / 24)
  return dockTop + distance * cushion * (2 - cushion)
}

function CuttingMat({ nodeId }: { nodeId?: string }) {
  return (
    <img
      alt=""
      className="cutting-mat"
      data-node-id={nodeId}
      src={imgCuttingMat}
      width={CUTTING_MAT.width}
      height={CUTTING_MAT.height}
      style={{ "--cutting-mat-scale": CUTTING_MAT.scale } as CSSProperties}
      draggable={false}
    />
  )
}

export default function App() {
  const navigate = useNavigate()
  const heroRef = useRef<HTMLElement>(null)
  const keyboardShellRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const requestHeroFrame = useRef<(() => void) | null>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const [shifted, setShifted] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionName>("home")
  const [navVisible, setNavVisible] = useState(false)
  const [soundOn, setSoundOn] = useState(isSoundEnabled)

  const motion = useRef({
    pointer: null as { x: number; y: number } | null,
    x: 0,
    y: 0,
    lift: 0,
    liftVelocity: 0,
  })
  const stateRef = useRef({ shifted, activeSection })
  stateRef.current = { shifted, activeSection }

  const qr = useMemo(() => {
    const code = qrcode(0, "M")
    code.addData("https://instagram.com/qwurty")
    code.make()
    const count = code.getModuleCount()
    let path = ""
    for (let row = 0; row < count; row++)
      for (let col = 0; col < count; col++)
        if (code.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`
    return { count, path }
  }, [])

  useEffect(() => {
    setSoundEnabled(soundOn)
  }, [soundOn])

  // One animation loop drives keyboard motion, the keyboard-to-nav morph,
  // scroll-linked state and the About "% complete" counter.
  useEffect(() => {
    const hero = heroRef.current
    const shell = keyboardShellRef.current
    const nav = navRef.current
    const about = aboutRef.current
    if (!hero || !shell || !nav) return

    const mat = hero.querySelector<HTMLElement>(".cutting-mat")
    const wave = hero.querySelector<HTMLElement>(".hero-shift-wave")
    const shadow = hero.querySelector<HTMLElement>(".hero-ground-shadow")
    const sectionNodes = [...SECTIONS].reverse().map((section) => ({
      section,
      element: document.getElementById(section),
    }))
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    )
    let frameId: number | undefined
    let previousFrame: number | undefined
    let lastSection = ""
    let lastNavVisible = false
    let lastPercent = -1
    let lastNavY: number | undefined
    let preferredScale = -1
    let baseScale = 0

    const measure = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const mobile = vw < 700
      const reduceMotion = motionPreference.matches
      const heroRect = hero.getBoundingClientRect()
      const marker = vh * 0.35
      const current = sectionNodes.find(({ element }) =>
        element ? element.getBoundingClientRect().top <= marker : false,
      )?.section ?? "home"
      const aboutRect = about?.getBoundingClientRect()
      const progress = clamp01(window.scrollY / Math.max(vh * 0.72, 1))
      const travel = reduceMotion ? 0 : progress
      const handoff = reduceMotion
        ? smoothstep(0.12, 0.25, progress)
        : smoothstep(0.045, 0.12, progress)
      const fit =
        LANDING_SCALE_LIMIT *
        Math.min(
          1,
          (vw - (mobile ? 24 : 64)) / KEYBOARD_WIDTH,
          (heroRect.height - (mobile ? 150 : 170)) / KEYBOARD_HEIGHT,
        )
      if (fit !== preferredScale) {
        preferredScale = fit
        baseScale = scaleBetweenMatLines(fit)
      }
      const scale = baseScale * (1 - travel * (mobile ? 0.3 : 0.6))
      return {
        vw, vh, mobile, reduceMotion, heroRect, current, aboutRect, progress, travel, handoff, scale,
      }
    }
    let view: ReturnType<typeof measure> | undefined

    const requestFrame = () => {
      if (frameId === undefined) frameId = requestAnimationFrame(frame)
    }
    const invalidateView = () => {
      view = undefined
      requestFrame()
    }
    const frame = (now: number) => {
      frameId = undefined
      const elapsed =
        previousFrame === undefined ? POINTER_FRAME_MS : now - previousFrame
      previousFrame = now
      const layoutChanged = !view
      const { vw, vh, mobile, reduceMotion, heroRect, current, aboutRect, progress, travel, handoff, scale } =
        (view ??= measure())
      const m = motion.current
      const live = reduceMotion ? 0 : 1 - smoothstep(0, 0.075, progress)
      const tilt = stepKeyboardTilt(m, m.pointer, heroRect, elapsed, live)
      if (reduceMotion || progress >= 0.46) {
        m.lift = m.liftVelocity = 0
      } else {
        stepKeyboardPress(m, elapsed)
      }

      const translateY = travel * -72 + m.lift

      shell.style.transform = `perspective(var(--keyboard-perspective)) translateY(${translateY}px) rotateX(${tilt.pitch}deg) rotateY(${tilt.yaw}deg) rotateZ(${tilt.roll}deg) scale(${scale})`
      shadow?.style.setProperty("--ground-shadow-x", `${-tilt.yaw * 0.7 * scale}px`)
      shadow?.style.setProperty("--ground-shadow-y", `${travel * -72 + m.lift * 0.25}px`)
      wave?.style.setProperty("--kb-y", `${translateY}px`)
      const matOffset = keyboardMatOffset(m, live)
      mat?.style.setProperty("--bg-x", `${matOffset.x}px`)
      mat?.style.setProperty("--bg-y", `${matOffset.y}px`)

      // Hand off in place, then let the row dock while the arrows merge into Contact.
      const t = reduceMotion ? 1 : smoothstep(0.115, 0.68, progress)
      const dockTop = mobile ? 8 : 14
      const startHeight = TOP_ROW.height * scale
      const rowTop = heroRect.top + heroRect.height / 2 + TOP_ROW.offsetY * scale +
        translateY - startHeight / 2
      const navY = approachDock(lerp(rowTop, dockTop, t), dockTop)
      if (navY !== lastNavY) {
        lastNavY = navY
        nav.style.setProperty("--nav-y", `${navY}px`)
      }

      if (!tilt.settled || m.lift || m.liftVelocity) {
        requestFrame()
      } else {
        previousFrame = undefined
      }
      if (!layoutChanged) return

      // Pointer-only frames reuse the last measured viewport and dock layout.
      const heroStyle = hero.style
      wave?.style.setProperty("--kb-scale", scale.toString())
      shadow?.style.setProperty("--ground-shadow-scale", scale.toString())
      heroStyle.setProperty("--top-row-opacity", `${1 - handoff}`)
      heroStyle.setProperty("--body-opacity", `${1 - smoothstep(0.12, 0.46, progress)}`)
      heroStyle.setProperty("--detail-opacity", `${1 - smoothstep(0, 0.22, progress)}`)
      heroStyle.setProperty("--row-one-lift", `${travel * -28}px`)
      heroStyle.setProperty("--row-two-lift", `${travel * -96}px`)
      heroStyle.setProperty("--row-three-lift", `${travel * -164}px`)
      heroStyle.setProperty("--row-one-scale", `${1 - travel * 0.08}`)
      heroStyle.setProperty("--row-two-scale", `${1 - travel * 0.1}`)
      heroStyle.setProperty("--row-three-scale", `${1 - travel * 0.12}`)
      heroStyle.setProperty("--rows-opacity", `${1 - smoothstep(0.07, 0.37, progress)}`)

      const merge = reduceMotion ? 1 : smoothstep(0.16, 0.50, progress)
      const labels = reduceMotion ? 1 : smoothstep(0.27, 0.56, progress)
      const rowCenterX =
        heroRect.left + heroRect.width / 2 + TOP_ROW.offsetX * scale
      const endWidth = mobile ? vw - 16 : Math.min(560, vw - 28)
      const endKeyHeight = mobile ? 44 : 42
      const navStyle = nav.style
      navStyle.setProperty("--nav-x", `${lerp(rowCenterX, vw / 2, t)}px`)
      navStyle.setProperty(
        "--nav-w",
        `${lerp(TOP_ROW.width * scale, endWidth, t)}px`,
      )
      navStyle.setProperty(
        "--nav-key-h",
        `${lerp(startHeight, endKeyHeight, t)}px`,
      )
      navStyle.setProperty("--nav-pad", `${lerp(0, 5, t)}px`)
      navStyle.setProperty("--nav-gap", `${lerp(TOP_ROW_GAP * scale, 4, t)}px`)
      navStyle.setProperty("--nav-key-r", `${lerp(13.338 * scale, 7, t)}px`)
      navStyle.setProperty("--nav-ks", `${lerp(scale, 0.6, t)}`)
      navStyle.setProperty("--nav-key-font", `${33.346 * scale}px`)
      navStyle.setProperty("--nav-text-font", `${TOP_ROW_LABEL_SIZE * scale}px`)
      navStyle.setProperty("--nav-key-pad", `${20 * scale}px`)
      // Interpolate proportions rather than raw flex weights, which bunch up at the end.
      navStyle.setProperty("--g-key", `${lerp(TOP_ROW_LINK_SHARE, 0.25, merge)}`)
      navStyle.setProperty(
        "--g-contact",
        `${lerp(TOP_ROW_CONTACT_SHARE, 0.25, merge)}`,
      )
      navStyle.setProperty("--nav-t", t.toString())
      navStyle.setProperty("--nav-merge", `${merge}`)
      navStyle.setProperty("--nav-label", `${labels}`)
      navStyle.setProperty("--nav-opacity", `${handoff}`)

      const navIsVisible = handoff >= 0.5
      if (navIsVisible !== lastNavVisible) {
        lastNavVisible = navIsVisible
        setNavVisible(navIsVisible)
      }

      if (current !== lastSection) {
        lastSection = current
        setActiveSection(current)
      }

      if (about && aboutRect && percentRef.current) {
        const percent = Math.round(
          clamp01((vh * 0.9 - aboutRect.top) / (aboutRect.height * 0.8)) * 100,
        )
        if (percent !== lastPercent) {
          lastPercent = percent
          percentRef.current.textContent = percent.toString()
          about.classList.toggle("is-complete", percent >= 100)
        }
      }
    }

    requestHeroFrame.current = requestFrame
    window.addEventListener("scroll", invalidateView, { passive: true })
    window.addEventListener("resize", invalidateView)
    motionPreference.addEventListener("change", invalidateView)
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(invalidateView) : undefined
    resizeObserver?.observe(hero)
    if (hero.parentElement) resizeObserver?.observe(hero.parentElement)
    requestFrame()

    return () => {
      requestHeroFrame.current = null
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      window.removeEventListener("scroll", invalidateView)
      window.removeEventListener("resize", invalidateView)
      motionPreference.removeEventListener("change", invalidateView)
      resizeObserver?.disconnect()
    }
  }, [])

  const goTo = (section: SectionName) => {
    document.getElementById(section)?.scrollIntoView({ block: "start" })
  }

  const goRelative = (direction: 1 | -1) => {
    const index = SECTIONS.indexOf(stateRef.current.activeSection)
    const next =
      SECTIONS[Math.min(SECTIONS.length - 1, Math.max(0, index + direction))]
    goTo(next)
  }

  const kick = (strength = 1) => {
    motion.current.liftVelocity += KEYBOARD_PRESS_IMPULSE * strength
    requestHeroFrame.current?.()
  }

  const activateShift = () => {
    if (!stateRef.current.shifted) {
      setShifted(true)
      playShiftChime()
      kick(2)
    } else {
      // Replay the full E -> U sequence by restarting the class-driven animations.
      const root = document.querySelector<HTMLElement>(".portfolio-root")
      if (root) {
        root.classList.remove("is-shifted")
        void root.offsetWidth
        root.classList.add("is-shifted")
      }
      playShiftChime()
      kick(2)
    }
  }

  const runKeyAction = (key: string) => {
    switch (key) {
      case "home":
      case "about":
      case "works":
        goTo(key)
        break
      case "left":
        goRelative(-1)
        break
      case "right":
      case "space":
        goRelative(1)
        break
      case "up":
        goTo("home")
        break
      case "name":
        goTo("contact")
        break
      case "ad":
        goTo("about")
        break
      case "option":
        setSoundOn((value) => !value)
        break
      case "shift":
        activateShift()
        break
    }
  }

  const tapSound = (element: HTMLElement) => {
    const weight = (element.dataset.weight ?? "medium") as KeyWeight
    playKeyTap(weight)
    kick(weight === "large" ? 1.4 : weight === "small" ? 0.7 : 1)
  }

  // Physical keyboard: animate the matching on-screen key and run its action.
  const tapKey = (key: string) => {
    const element = document.querySelector<HTMLElement>(`[data-key="${key}"]`)
    if (!element) return
    tapSound(element)
    element.classList.remove("is-tapped")
    void element.offsetWidth
    element.classList.add("is-tapped")
    window.setTimeout(() => element.classList.remove("is-tapped"), 200)
  }

  useEffect(() => {
    let projectShortcutTimer: number | undefined

    const handleKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.repeat) return
      const { shifted: isShifted } = stateRef.current
      const key = event.key.toLowerCase()
      if (key === "shift") {
        tapKey("shift")
        activateShift()
      } else if (["q", "w", "e", "r", "t", "y"].includes(key)) {
        tapKey(key)
        runKeyAction(key)
      } else if (key === "u" && isShifted) {
        tapKey("e")
        runKeyAction("e")
      } else if (isProjectKey(key)) {
        if (
          event.defaultPrevented ||
          event.altKey ||
          event.shiftKey ||
          (event.target instanceof HTMLElement &&
            event.target.closest(
              "input, textarea, select, [contenteditable]:not([contenteditable='false'])",
            ))
        ) {
          return
        }
        event.preventDefault()
        tapKey(key)
        window.clearTimeout(projectShortcutTimer)
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
        projectShortcutTimer = window.setTimeout(() => {
          void navigate(projectCollectionPath(PROJECT_COLLECTIONS[key].id), {
            viewTransition: !reduced,
          })
        }, reduced ? 0 : 85)
      } else if (key === "arrowleft" || key === "arrowright") {
        event.preventDefault()
        const id = key === "arrowleft" ? "left" : "right"
        tapKey(id)
        runKeyAction(id)
      } else if (key === "arrowup") {
        tapKey("up")
      } else if (key === " ") {
        tapKey("space")
      } else if (key === "alt") {
        tapKey("option")
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => {
      window.removeEventListener("keydown", handleKey)
      window.clearTimeout(projectShortcutTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate])

  const handleKeyboardPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (event.button !== 0) return
    const key = (event.target as HTMLElement).closest<HTMLElement>("[data-key]")
    if (key) tapSound(key)
  }

  // Hover sound is a quiet tick; presses still use the full mechanical tap.
  const handleKeyboardPointerOver = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType === "touch") return
    const key = (event.target as HTMLElement).closest<HTMLElement>("[data-key]")
    const from = event.relatedTarget as Node | null
    if (!key || (from && key.contains(from))) return
    playKeyHover(key.dataset.weight === "large")
  }

  const handleKeyboardClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const key = (event.target as HTMLElement).closest<HTMLElement>("[data-key]")
    if (!key?.dataset.key) return
    // detail === 0 means keyboard activation (Enter/Space on a focused key).
    if (event.detail === 0) tapSound(key)
    if (key instanceof HTMLAnchorElement) {
      if (!key.getAttribute("href")?.startsWith("#") || event.defaultPrevented ||
          event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
    }
    runKeyAction(key.dataset.key)
  }

  const handleHeroPointer = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return
    motion.current.pointer = { x: event.clientX, y: event.clientY }
    requestHeroFrame.current?.()
  }

  const resetHeroPointer = () => {
    motion.current.pointer = null
    requestHeroFrame.current?.()
  }

  const navKeyLabels: Record<SectionName, string> = {
    home: "HOME",
    about: "ABOUT",
    works: "WORKS",
    contact: "",
  }

  return (
    <div
      className={`portfolio-root bg-[#efefef] content-stretch flex flex-col items-start relative size-full ${
        shifted ? "is-shifted" : ""
      } ${soundOn ? "" : "is-muted"}`}
      data-node-id="348:1250"
      data-name="aaaaaaaa"
    >
      <nav
        className={`compact-keyboard ${navVisible ? "is-visible" : ""}`}
        aria-label="Primary navigation"
        inert={!navVisible}
        ref={navRef}
      >
        {SECTIONS.map((section) => (
          <button
            aria-current={activeSection === section ? "true" : undefined}
            className={activeSection === section ? "is-active" : ""}
            data-section={section}
            key={section}
            onClick={() => {
              playKeyTap("small")
              goTo(section)
            }}
            type="button"
          >
            {section === "contact" ? (
              <span aria-hidden className="nav-arrows">
                <i>◀︎</i>
                <i>▲</i>
                <i>▶︎</i>
              </span>
            ) : (
              <span aria-hidden className="nav-key-label">
                {navKeyLabels[section]}
              </span>
            )}
            <span className="nav-label">{section}</span>
          </button>
        ))}
      </nav>

      <section
        id="home"
        aria-label="Home"
        className="hero"
        onPointerCancel={resetHeroPointer}
        onPointerEnter={handleHeroPointer}
        onPointerLeave={resetHeroPointer}
        onPointerMove={handleHeroPointer}
        ref={heroRef}
        style={
          {
            "--shift-x": `${SHIFT_CENTER.x}px`,
            "--shift-y": `${SHIFT_CENTER.y}px`,
          } as CSSProperties
        }
      >
        <CuttingMat />
        <div aria-hidden className="hero-shift-wave" />
        <div className="keyboard-center">
          <div aria-hidden className="keyboard-ground-shadow hero-ground-shadow" />
          <div className="hero-keyboard-shell" ref={keyboardShellRef}>
            <div className="hero-underplate" aria-hidden>
              <img alt="" src={imgKeyboardUnderplate} />
            </div>
            <div
              className="hero-keyboard"
              onClick={handleKeyboardClick}
              onPointerDown={handleKeyboardPointerDown}
              onPointerOver={handleKeyboardPointerOver}
            >
              <div aria-hidden className="keyboard-plate-finish hero-plate-finish" />
              <div aria-hidden className="hero-plate-grain" />
              <nav className="hero-nav-row" aria-label="Keyboard navigation" inert={navVisible}>
                {LANDING_NAV_KEYS.map(({ key, label, hint, description, href }) => {
                  const props = {
                    className: `hero-key hero-nav-key${hint ? " hero-arrow-key" : ""}`,
                    "data-key": key,
                    "data-weight": "small",
                    "aria-label": description,
                  }
                  const face = (
                    <>
                      <span className="key-cap" aria-hidden />
                      <span className="hero-key-label">{label}</span>
                      {hint && <span className="key-descriptor" aria-hidden>{hint}</span>}
                    </>
                  )
                  return href ? (
                    <a key={key} href={href} {...props}>{face}</a>
                  ) : (
                    <button key={key} type="button" {...props}>{face}</button>
                  )
                })}
              </nav>
              <div className="hero-key-row hero-letter-row">
                {Array.from("QWERTY", (letter, index) => (
                  <button
                    key={letter}
                    className={`hero-key hero-square-key letter-key${letter === "E" ? " e-key" : ""}`}
                    data-key={letter.toLowerCase()}
                    data-weight="medium"
                    aria-label={`Type ${letter === "E" && shifted ? "U" : letter}`}
                    style={{ "--i": index } as CSSProperties}
                    type="button"
                  >
                    <span className="key-cap" aria-hidden />
                    {letter === "E" ? (
                      <>
                        <span aria-hidden className="shift-ring" />
                        <span aria-hidden className="shift-ring shift-ring-late" />
                        <span aria-hidden className="shift-sparks">
                          {Array.from({ length: 10 }, (_, spark) => (
                            <i key={spark} style={{ "--a": `${spark * 36}deg` } as CSSProperties} />
                          ))}
                        </span>
                        <span className="hero-key-label qwurty-letter" aria-hidden>
                          <span className="glyph glyph-e">E</span>
                          <span className="glyph glyph-u">U</span>
                        </span>
                      </>
                    ) : (
                      <span className="hero-key-label">{letter}</span>
                    )}
                  </button>
                ))}
              </div>
              <div className="hero-key-row hero-project-row">
                <a
                  className="hero-key hero-name-key"
                  href="#contact"
                  data-key="name"
                  data-weight="small"
                  aria-label="Contact Kurt Deduyo"
                >
                  <span className="key-cap" aria-hidden />
                  <span className="hero-key-label">Kurt Deduyo</span>
                  <span className="key-descriptor" aria-hidden>CONTACT</span>
                </a>
                {Object.values(PROJECT_COLLECTIONS).map(({ key, title, id }) => (
                  <Link
                    key={key}
                    to={projectCollectionPath(id)}
                    viewTransition
                    aria-label={`View ${title.toLowerCase()} projects`}
                    aria-keyshortcuts={key}
                    className="hero-key hero-square-key project-key"
                    data-key={key}
                    data-weight="medium"
                  >
                    <span className="key-cap" aria-hidden />
                    <span className="hero-key-label">{key}</span>
                    <span className="key-descriptor" aria-hidden>{title.toUpperCase()}</span>
                  </Link>
                ))}
              </div>
              <div className="hero-key-row hero-bottom-row">
                <a
                  className="hero-key hero-modifier-key"
                  href="#about"
                  data-key="ad"
                  data-weight="small"
                  aria-label="About the art director"
                >
                  <span className="key-cap" aria-hidden />
                  <span className="hero-key-label">AD</span>
                  <span className="key-descriptor" aria-hidden>ABOUT</span>
                </a>
                <button
                  className="hero-key hero-space-key"
                  data-key="space"
                  data-weight="large"
                  aria-label="Next section"
                  type="button"
                >
                  <span className="key-cap" aria-hidden />
                  <span className="key-descriptor" aria-hidden>NEXT SECTION</span>
                </button>
                <button
                  className="hero-key hero-modifier-key"
                  data-key="option"
                  data-weight="small"
                  aria-label="Toggle key sound"
                  aria-pressed={soundOn}
                  type="button"
                >
                  <span className="key-cap" aria-hidden />
                  <span className="hero-key-label">⌥</span>
                  <span className="key-descriptor" aria-hidden>SOUND</span>
                </button>
              </div>
              <button
                aria-label="Activate QWURTY and explore"
                className="shift-key"
                data-key="shift"
                data-weight="large"
                type="button"
              >
                <img alt="" className="shift-key-image" src={imgRectangle6885} />
                <span className="shift-key-legend" aria-hidden>
                  <span className="shift-symbol">⇧</span>
                  <span>SHIFT</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        id="about"
        className="about-bsod relative shrink-0 w-full"
        data-node-id="348:1926"
        data-name="About"
        ref={aboutRef}
      >
        <div className="bsod-inner">
          <p aria-hidden className="bsod-face">
            <span className="face-eyes">
              <span className="eye eye-open">:</span>
              <span className="eye eye-wink">;</span>
            </span>
            <span className="face-mouth">)</span>
          </p>
          <h2 className="bsod-lead">
            Not every idea needs to start from scratch. Sometimes, it just needs
            a SHIFT.
          </h2>
          <p className="bsod-progress">
            <span ref={percentRef}>0</span>% complete
            <span className="bsod-progress-done">
              {" "}
              &mdash; perspective shifted
            </span>
          </p>
          <div className="bsod-footer">
            <a
              aria-label="Open @qwurty on Instagram"
              className="bsod-qr"
              href="https://instagram.com/qwurty"
              rel="noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden
                shapeRendering="crispEdges"
                viewBox={`-2 -2 ${qr.count + 4} ${qr.count + 4}`}
              >
                <rect
                  fill="#fff"
                  height={qr.count + 4}
                  width={qr.count + 4}
                  x={-2}
                  y={-2}
                />
                <path d={qr.path} fill="var(--orange)" />
              </svg>
            </a>
            <div className="bsod-info">
              <p>
                There's always another perspective, another possibility, and
                another way to do things.
              </p>
              <p className="bsod-code">SHIFT_THE_EXPECTED</p>
            </div>
          </div>
        </div>
      </section>
      <ProjectSection
        caretColor="#ffe500"
        brief="To develop a resource that makes type testing more relevant to Filipino design practices and languages."
        credits={[
          { label: "Project Manager", names: "Ali Cabato" },
          { label: "Internals Operation", names: "Celina Felizardo" },
          {
            label: "Externals Communication",
            names: "Gabrielle Papa",
          },
        ]}
        id="works"
        images={[
          {
            src: imgPangramatika,
            alt: "Pangramatika brand and web design project board",
            width: 1114,
            height: 4987,
          },
        ]}
        insight="We put Filipino culture into the way our type looks, but not always into the words it speaks."
        recognition={{
          label: "Top Capstone",
          category: "Interactive Design Category",
          stamp: {
            src: assetUrl("ciit-capstone-stamp.png"),
            alt: "CIIT College of Innovation and Integrated Technology",
            width: 960,
            height: 147,
          },
        }}
        role="Art Direction, Brand & UI/UX Designer"
        shift={{
          title: "Tipo natin, teksto natin.",
          description: "Connecting Filipino Design Culture and Philippine Languages.",
        }}
        subtitle="Web-based Resource for Filipino Typography Practice"
        title="Pangramatika"
        titleHref="https://pangramatika.com"
        year="2025"
      />
      <ProjectSection
        caretColor="#ca3ee0"
        brief="Filipinos often avoid talking about death, making important plans harder to discuss before they are needed."
        credits={[
          {
            label: "Research & Copywriting",
            names: "Yamika Montemayor, Karl Villamil",
          },
          { label: "Illustration", names: "Khalil Amaga, Trisha De Ocampo" },
        ]}
        id="project-paano"
        images={[
          {
            src: imgPaanoFlat,
            alt: "Paano Ka Mamamatay campaign project board",
            width: 1114,
            height: 3277,
          },
        ]}
        insight="We put off talking about death until a lamay gives us a reason to confront it."
        role="Art Direction, Brand and Layout Design"
        shift={{
          title: "Pag-usapan bago paglamayan.",
          description:
            "Shifting conversations about death to the moments when families can still prepare for it together.",
        }}
        subtitle="A digital campaign making death planning a conversation about family."
        title="Paano Ka Mamamatay?"
        visualLeft
        year="2025"
      />
      <ProjectSection
        caretColor="#ff0080"
        brief="Introduce a non-alcoholic mocktail brand made specifically for campus life."
        credits={[
          { label: "Internals Operation", names: "Celina Felizardo" },
          { label: "Marketing Director", names: "Ali Cabato" },
          { label: "Copywriter", names: "Gabrielle Papa" },
        ]}
        id="project-sans"
        images={[
          {
            src: imgSansFlat,
            alt: "Sans Spirit brand and packaging project board",
            width: 1114,
            height: 3701,
          },
        ]}
        insight="Campus has reasons to celebrate, but no drink of its own."
        role="Art Direction, Brand and Packaging Design"
        shift={{
          title: "A whole new campus spirit.",
          description: "A fresh take on campus drinking through playful, alcohol-free mocktails.",
        }}
        subtitle="A campus mocktail brand reimagining student drinking culture."
        title="Sans Spirit"
        year="2026"
      />
      <ProjectSection
        caretColor="#3738c9"
        brief="Create a playlist-sharing app that makes music discovery more personal."
        id="project-chune"
        images={[
          {
            src: imgChuneFlat,
            alt: "CHUNE music app project board",
            width: 1114,
            height: 2884,
          },
        ]}
        insight="We express who we are through what we choose to share, and music is no exception."
        role="Art Direction, Product Design"
        shift={{
          title: "Curate who you are.",
          description:
            "Turning the act of choosing and sharing songs into a way of expressing yourself through music.",
        }}
        subtitle="A social music app turning playlist curation into self-expression."
        title="CHUNE"
        visualLeft
        year="2026"
      />
      <section
        id="contact"
        className="contact-section relative shrink-0 w-full"
        data-node-id="348:2018"
        data-name="Contact"
        ref={contactRef}
      >
        <CuttingMat />
        <ContactDevice portrait={contactPortrait} pointerSurface={contactRef} />
      </section>
    </div>
  )
}
