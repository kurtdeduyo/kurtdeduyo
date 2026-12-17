import { type RefObject, useEffect, useRef, useState } from "react"
import { assetUrl } from "./assets"
import {
  KEYBOARD_PRESS_IMPULSE,
  POINTER_FRAME_MS,
  keyboardMatOffset,
  stepKeyboardPress,
  stepKeyboardTilt,
} from "./keyboardMotion"
import { playKeyHover, playKeyTap } from "./keySound"

const contactLogo = assetUrl("contact-logo.png")

const contacts = [
  { label: "Mail", detail: "workwithkart@gmail.com", href: "mailto:workwithkart@gmail.com" },
  { label: "Instagram", detail: "@qwurty", href: "https://instagram.com/qwurty" },
  {
    label: "LinkedIn",
    detail: "Kurt Deduyo",
    href: "https://ph.linkedin.com/in/kurt-deduyo-b09761377",
  },
  { label: "Behance", detail: "Kurt Deduyo", href: "https://www.behance.net/kurtdeduyo" },
]

const screenPhrases = [
  "also QWURTY",
  "Art Director",
  "Graphic Designer",
  "Illustrator",
  "Shifter.",
]

function ScreenIdentity() {
  const screenRef = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState(screenPhrases[0])
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const screen = screenRef.current
    if (!screen) return

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let timer: number | undefined
    let phraseIndex = 0
    let length = screenPhrases[0].length
    let deleting = true
    let started = false

    const advance = () => {
      started = true
      const phrase = screenPhrases[phraseIndex]
      length += deleting ? -1 : 1
      setTyped(phrase.slice(0, length))

      let delay = deleting ? 28 : 55
      if (!deleting && length === phrase.length) {
        deleting = true
        delay = phraseIndex === screenPhrases.length - 1 ? 3300 : 1000
      } else if (deleting && length === 0) {
        deleting = false
        phraseIndex = (phraseIndex + 1) % screenPhrases.length
        delay = 140
      }
      timer = window.setTimeout(advance, delay)
    }

    const syncPlayback = () => {
      window.clearTimeout(timer)
      setReducedMotion(preference.matches)
      if (visible && !document.hidden && !preference.matches) {
        timer = window.setTimeout(advance, started ? 200 : 1000)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    })
    observer.observe(screen)
    syncPlayback()
    preference.addEventListener("change", syncPlayback)
    document.addEventListener("visibilitychange", syncPlayback)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      preference.removeEventListener("change", syncPlayback)
      document.removeEventListener("visibilitychange", syncPlayback)
    }
  }, [])

  return (
    <div className="hardware-screen-identity" ref={screenRef}>
      <h2 className="hardware-screen-name">Kurt Deduyo</h2>
      {reducedMotion ? (
        <p className="hardware-screen-roles">
          {screenPhrases[0]}<br />
          {screenPhrases.slice(1, 3).join(" · ")}<br />
          {screenPhrases.slice(3).join(" · ")}
        </p>
      ) : (
        <>
          <p className="sr-only">{screenPhrases.join(", ")}</p>
          <p className="hardware-screen-typing" aria-hidden>
            {typed}<span className="hardware-screen-caret">▎</span>
          </p>
        </>
      )}
    </div>
  )
}

function ContactIcon({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {label === "Mail" ? (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : label === "Instagram" ? (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
        </>
      ) : label === "Behance" ? (
        <>
          <path d="M3 18V6h4.6a3 3 0 0 1 0 6H3m4.8 0a3 3 0 0 1 0 6H3" />
          <path d="M15 7h5m-6 7h7v-.25a3.5 3.5 0 0 0-7 0v.75a3.5 3.5 0 0 0 3.5 3.5H20" />
        </>
      ) : (
        <>
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <circle cx="7.5" cy="7" r="1.4" fill="currentColor" stroke="none" />
          <path d="M7.5 10.5V17M11.5 17v-6.5m0 3a3 3 0 0 1 6 0V17" />
        </>
      )}
    </svg>
  )
}

export default function ContactDevice({
  portrait,
  pointerSurface,
}: {
  portrait: string
  pointerSurface: RefObject<HTMLElement | null>
}) {
  const [portraitFailed, setPortraitFailed] = useState(false)
  const deviceRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)
  const pressDevice = useRef<(() => void) | null>(null)

  useEffect(() => {
    const surface = pointerSurface.current
    const style = deviceRef.current?.style
    if (!surface || !style) return

    const matStyle = surface.querySelector<HTMLElement>(".cutting-mat")?.style
    const shadowStyle = shadowRef.current?.style
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const position = { x: 0, y: 0 }
    let pointer: { x: number; y: number } | null = null
    let bounds: DOMRect | undefined
    let frameId: number | undefined
    let previousFrame: number | undefined
    const press = { lift: 0, liftVelocity: 0 }

    const applyPose = (pitch: number, yaw: number, roll: number) => {
      style.setProperty("--device-rx", `${pitch}deg`)
      style.setProperty("--device-ry", `${yaw}deg`)
      style.setProperty("--device-rz", `${roll}deg`)
      style.setProperty("--device-lift", `${press.lift}px`)
      style.setProperty("--device-glare", `${0.65 + Math.min(0.3, Math.abs(yaw) * 0.035)}`)
      const matOffset = keyboardMatOffset(position)
      matStyle?.setProperty("--bg-x", `${matOffset.x}px`)
      matStyle?.setProperty("--bg-y", `${matOffset.y}px`)
      shadowStyle?.setProperty("--ground-shadow-x", `${-yaw * 0.7}px`)
      shadowStyle?.setProperty("--ground-shadow-y", `${press.lift * 0.25}px`)
    }
    const requestFrame = () => {
      if (frameId === undefined) frameId = requestAnimationFrame(animateTilt)
    }
    const animateTilt = (now: number) => {
      frameId = undefined
      const elapsed = previousFrame === undefined ? POINTER_FRAME_MS : now - previousFrame
      previousFrame = now
      // Follow the stationary section, not the device's transformed bounds.
      const view = (bounds ??= surface.getBoundingClientRect())
      const inside = pointer && pointer.x >= view.left && pointer.x <= view.right &&
        pointer.y >= view.top && pointer.y <= view.bottom
      const tilt = stepKeyboardTilt(position, inside ? pointer : null, view, elapsed)

      stepKeyboardPress(press, elapsed)
      applyPose(tilt.pitch, tilt.yaw, tilt.roll)
      if (!tilt.settled || press.lift || press.liftVelocity) requestFrame()
      else previousFrame = undefined
    }
    const trackPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || media.matches) return
      pointer = { x: event.clientX, y: event.clientY }
      requestFrame()
    }
    const resetPointer = () => {
      if (!pointer) return
      pointer = null
      requestFrame()
    }
    const invalidateBounds = () => {
      bounds = undefined
      if (pointer) requestFrame()
    }
    const stopMotion = () => {
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      frameId = previousFrame = undefined
      bounds = undefined
      pointer = null
      position.x = position.y = press.lift = press.liftVelocity = 0
      applyPose(0, 0, 0)
    }
    const updatePreference = () => {
      if (media.matches) stopMotion()
    }
    const handleVisibility = () => {
      if (document.hidden) stopMotion()
    }
    applyPose(0, 0, 0)
    pressDevice.current = () => {
      if (media.matches) return
      press.liftVelocity += KEYBOARD_PRESS_IMPULSE
      requestFrame()
    }
    const listeners = new AbortController()
    const passive = { passive: true, signal: listeners.signal }
    surface.addEventListener("pointerenter", trackPointer, passive)
    surface.addEventListener("pointermove", trackPointer, passive)
    surface.addEventListener("pointerleave", resetPointer, passive)
    surface.addEventListener("pointercancel", resetPointer, passive)
    window.addEventListener("scroll", invalidateBounds, passive)
    window.addEventListener("resize", invalidateBounds, passive)
    window.addEventListener("blur", stopMotion, { signal: listeners.signal })
    document.addEventListener("visibilitychange", handleVisibility, { signal: listeners.signal })
    media.addEventListener("change", updatePreference)
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(invalidateBounds) : undefined
    resizeObserver?.observe(surface)
    return () => {
      pressDevice.current = null
      if (frameId !== undefined) cancelAnimationFrame(frameId)
      listeners.abort()
      resizeObserver?.disconnect()
      media.removeEventListener("change", updatePreference)
    }
  }, [pointerSurface])

  return (
    <div className="contact-hardware-stage w-full">
      <div ref={shadowRef} className="keyboard-ground-shadow contact-ground-shadow" aria-hidden />
      <div ref={deviceRef} className="contact-hardware w-full">
        <div
          className="hardware-chassis-surface keyboard-plate-finish"
          aria-hidden
        />
        <span className="hardware-case-side" aria-hidden />
        <span
          className="hardware-case-side hardware-case-side-right"
          aria-hidden
        />
        <div className="hardware-display-layer">
          <span className="hardware-display-seat" aria-hidden />
          <span className="hardware-display-side" aria-hidden />
          <div className="hardware-display-face">
            <div className="hardware-display-frame" aria-hidden />
            <div className="hardware-display-bezel" aria-hidden />
            <div className="hardware-display-glass">
              <div className="hardware-profile" aria-hidden>
                <div className="hardware-profile-photo">
                  {portraitFailed ? (
                    <span className="hardware-profile-fallback">KD</span>
                  ) : (
                    <img src={portrait} alt="" onError={() => setPortraitFailed(true)} />
                  )}
                  <img className="hardware-profile-logo" src={contactLogo} alt="" />
                </div>
              </div>
              <ScreenIdentity />
              <span className="hardware-screen-glare" aria-hidden />
            </div>
          </div>
        </div>
        <nav className="contact-key-row" aria-label="Contact Kurt Deduyo">
          {contacts.map(({ label, detail, href }, index) => (
            <a
              key={label}
              href={href}
              target={index ? "_blank" : undefined}
              rel={index ? "noreferrer" : undefined}
              aria-label={`${label} — ${detail}`}
              className="hardware-key"
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") playKeyHover(false)
              }}
              onPointerDown={(event) => {
                if (event.button !== 0) return
                playKeyTap("medium")
                pressDevice.current?.()
              }}
              onClick={(event) => {
                if (event.detail === 0) {
                  playKeyTap("medium")
                  pressDevice.current?.()
                }
              }}
            >
              <span className="hardware-key-cap">
                <span className="hardware-key-face">
                  <ContactIcon label={label} />
                  <span className="key-descriptor" aria-hidden>
                    {detail}
                  </span>
                </span>
                <span className="hardware-key-side" aria-hidden />
              </span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
