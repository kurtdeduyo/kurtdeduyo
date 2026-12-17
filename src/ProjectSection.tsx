import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react"

export type ProjectMedia = {
  src: string
  alt: string
  width?: number
  height?: number
}

export type ProjectSectionProps = {
  caretColor?: string
  id: string
  title: string
  titleHref?: string
  categoryLabel?: string
  subtitle: string
  recognition?: { label: string; category?: string; stamp: ProjectMedia }
  brief?: string
  insight?: string
  shift?: { title: string; description: string }
  year?: string | readonly [start: string, end: string]
  role: string
  credits?: ReadonlyArray<{ label: string; names: string }>
  images: readonly ProjectMedia[]
  video?: {
    sources: readonly { src: string; type: string }[]
    poster: string
    label: string
    width: number
    height: number
  }
  imageLayout?: "paired"
  fullWidthImageCount?: number
  prioritizeCover?: boolean
  visualLeft?: boolean
}

export function ProjectTitle({
  title,
  href,
  animate = true,
  heading: Heading = "h2",
  className,
}: {
  title: string
  href?: string
  animate?: boolean
  heading?: "h1" | "h2"
  className?: string
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const characters = useMemo(() => Array.from(title), [title])
  // -1 waits offscreen; null shows the full title with a trailing caret.
  const [typedLength, setTypedLength] = useState<number | null>(null)

  useEffect(() => {
    const heading = headingRef.current
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!animate || !heading || !("IntersectionObserver" in window)) {
      return
    }

    let hasPlayed = false
    let timer: number | undefined
    const stopTyping = () => {
      window.clearTimeout(timer)
      timer = undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (preference.matches) return
        const { intersectionRatio } = entries[entries.length - 1]
        if (intersectionRatio < 0.15) {
          stopTyping()
          hasPlayed = false
          setTypedLength(-1)
          return
        }
        if (intersectionRatio < 0.65 || hasPlayed) return

        hasPlayed = true
        let typed = 0
        const typeNext = () => {
          typed += 1
          if (typed >= characters.length) {
            setTypedLength(null)
            return
          }
          setTypedLength(typed)
          const delay =
            characters[typed] === " " ? 110 : 48 + ((typed * 17) % 27)
          timer = window.setTimeout(typeNext, delay)
        }
        setTypedLength(0)
        timer = window.setTimeout(typeNext, 160)
      },
      { threshold: [0.15, 0.65] },
    )

    const handlePreference = () => {
      observer.disconnect()
      stopTyping()
      hasPlayed = false
      setTypedLength(preference.matches ? null : -1)
      if (!preference.matches) observer.observe(heading)
    }
    handlePreference()
    preference.addEventListener("change", handlePreference)

    return () => {
      observer.disconnect()
      stopTyping()
      preference.removeEventListener("change", handlePreference)
    }
  }, [animate, characters])

  const caretIndex =
    typedLength === null ? characters.length - 1 : typedLength < 0 ? -1 : Math.max(0, typedLength - 1)
  const caretState = typedLength === null ? "rest" : typedLength === 0 ? "before" : "after"

  const content = animate ? (
    <span aria-hidden>
      {characters.map((character, index) => (
        <span
          key={index}
          className={
            typedLength !== null && index >= typedLength ? "invisible" : undefined
          }
          data-caret={index === caretIndex ? caretState : undefined}
        >
          {character}
        </span>
      ))}
    </span>
  ) : title

  return (
    <Heading ref={headingRef} className={className} aria-label={animate ? title : undefined}>
      {href ? (
        <a
          className="project-title-link"
          href={href}
          aria-label={`${title} (opens in a new tab)`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
          <svg
            aria-hidden="true"
            focusable="false"
            className={`project-title-link-icon${animate && typedLength !== null ? " invisible" : ""}`}
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 3h6v6m0-6-8 8" />
            <path d="M15 12v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
          </svg>
        </a>
      ) : content}
    </Heading>
  )
}

export default function ProjectSection({
  caretColor,
  id,
  title,
  titleHref,
  categoryLabel,
  subtitle,
  recognition,
  brief,
  insight,
  shift,
  year,
  role,
  credits = [],
  images,
  video,
  imageLayout,
  fullWidthImageCount = 0,
  prioritizeCover = false,
  visualLeft = false,
}: ProjectSectionProps) {
  const paired = imageLayout === "paired"
  const artwork = images.map(({ src, alt, width, height }, index) => (
    <img
      key={src}
      alt={alt}
      width={width}
      height={height}
      loading={prioritizeCover && index === 0 ? "eager" : "lazy"}
      style={paired && index >= fullWidthImageCount && width && height ? { flexGrow: width / height } : undefined}
      src={src}
    />
  ))

  return (
    <section
      className={`project-section ${visualLeft ? "is-visual-left" : ""}`}
      id={id}
      style={caretColor ? ({ "--project-caret-color": caretColor } as CSSProperties) : undefined}
    >
      <div className="project-spine" data-name="Spine">
        <div className="project-spine-content">
          <header className="project-intro" data-name="Hero Section">
            <div className="project-heading">
              {categoryLabel && <p className="project-category-label">{categoryLabel}</p>}
              <ProjectTitle title={title} href={titleHref} />
            </div>
            <p className="project-subtitle">{subtitle}</p>
          </header>
          {(brief || insight || shift) && (
            <dl className="project-details" data-name="Spine Section">
              {brief && (
                <div>
                  <dt>Brief</dt>
                  <dd>{brief}</dd>
                </div>
              )}
              {insight && (
                <div>
                  <dt>Insight</dt>
                  <dd>{insight}</dd>
                </div>
              )}
              {shift && (
                <div>
                  <dt>Shift</dt>
                  <dd>
                    <strong>{shift.title}</strong>
                    <p className="mt-1">{shift.description}</p>
                  </dd>
                </div>
              )}
            </dl>
          )}
          <div className="project-credit-block" data-name="Credits Section">
            <p className="project-meta">
              {typeof year === "string" ? (
                <time dateTime={year}>{year}</time>
              ) : year && (
                <span className="whitespace-nowrap">
                  <time dateTime={year[0]}>{year[0]}</time>
                  {"–"}
                  <time dateTime={year[1]}>{year[1]}</time>
                </span>
              )}
              <strong>{role}</strong>
            </p>
            {credits.length > 0 && (
              <ul className="project-credits" role="list">
                {credits.map(({ label, names }) => (
                  <li key={label}>
                    <strong>{label}</strong>
                    <span>{names}</span>
                  </li>
                ))}
              </ul>
            )}
            {recognition && (
              <div className="project-recognition">
                <img {...recognition.stamp} />
                <p className="project-recognition-label">
                  <strong>{recognition.label}{recognition.category ? ":" : ""}</strong>
                  {recognition.category && <span>{recognition.category}</span>}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <figure className={`project-visual${paired ? " is-paired" : ""}${video ? " is-video" : ""}`}>
        {video && (
          <video
            key={video.sources[0]?.src}
            aria-label={video.label}
            controls
            playsInline
            preload="none"
            poster={video.poster}
            width={video.width}
            height={video.height}
          >
            {video.sources.map(({ src, type }) => (
              <source key={src} src={src} type={type} />
            ))}
          </video>
        )}
        {paired ? (
          <>
            {artwork.slice(0, fullWidthImageCount)}
            {Array.from({ length: Math.ceil((artwork.length - fullWidthImageCount) / 2) }, (_, row) => {
              const start = fullWidthImageCount + row * 2
              return (
                <div className="project-visual-row" key={images[start].src}>
                  {artwork.slice(start, start + 2)}
                </div>
              )
            })}
          </>
        ) : artwork}
      </figure>
    </section>
  )
}
