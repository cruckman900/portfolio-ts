import { Fragment, useState, useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"
import { createPortal } from "react-dom"
import { useTheme } from "@/context/ThemeContext"
import styles from "./ScreenshotGrid.module.scss"
import { ScreenshotItem } from "@/types/screenshot"

interface ScreenshotGridProps {
    screenshots: ScreenshotItem[]
}

export default function ScreenshotGrid({ screenshots }: ScreenshotGridProps) {
    const { theme } = useTheme()
    const [activeIndex, setActiveIndex] = useState<number | null>(null)
    const magnifierRef = useRef<HTMLDivElement>(null)
    const modalImageContainerRef = useRef<HTMLDivElement>(null)
    const [zoomImageStyle, setZoomImageStyle] = useState<CSSProperties>()
    const [zoomRegionStyle, setZoomRegionStyle] = useState<CSSProperties>()
    const [zoomActive, setZoomActive] = useState(false)

    const active = activeIndex !== null ? screenshots[activeIndex] : null
    const deckIndices = activeIndex === null || screenshots.length === 0
        ? []
        : [...new Set([-2, -1, 0, 1, 2].map(offset =>
            (activeIndex + offset + screenshots.length) % screenshots.length
        ))]

    const positionMagnifier = (image: HTMLImageElement, clientX: number, clientY: number) => {
        if (!magnifierRef.current) return

        const imageBounds = image.getBoundingClientRect()
        if (!imageBounds.width || !imageBounds.height) return

        const zoom = 2.5
        const pointerX = Math.min(1, Math.max(0, (clientX - imageBounds.left) / imageBounds.width))
        const pointerY = Math.min(1, Math.max(0, (clientY - imageBounds.top) / imageBounds.height))
        const zoomedWidth = imageBounds.width * zoom
        const zoomedHeight = imageBounds.height * zoom
        const cropWidth = magnifierRef.current.clientWidth / zoom
        const cropHeight = magnifierRef.current.clientHeight / zoom
        const cropLeft = Math.min(imageBounds.width - cropWidth, Math.max(0, pointerX * imageBounds.width - cropWidth / 2))
        const cropTop = Math.min(imageBounds.height - cropHeight, Math.max(0, pointerY * imageBounds.height - cropHeight / 2))
        const left = -cropLeft * zoom
        const top = -cropTop * zoom
        const containerBounds = modalImageContainerRef.current?.getBoundingClientRect()

        if (containerBounds) {
            setZoomRegionStyle({
                left: `${imageBounds.left - containerBounds.left + cropLeft}px`,
                top: `${imageBounds.top - containerBounds.top + cropTop}px`,
                width: `${cropWidth}px`,
                height: `${cropHeight}px`,
            })
        }

        setZoomImageStyle({
            position: 'absolute',
            width: `${zoomedWidth}px`,
            height: `${zoomedHeight}px`,
            maxWidth: 'none',
            maxHeight: 'none',
            left: `${left}px`,
            top: `${top}px`,
        })
    }

    const updateMagnifier = (event: ReactPointerEvent<HTMLImageElement>) => {
        if (event.pointerType === 'touch') return
        setZoomActive(true)
        positionMagnifier(event.currentTarget, event.clientX, event.clientY)
    }

    // Keyboard navigation inside modal
    useEffect(() => {
        if (activeIndex === null) return

        const handler = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") {
                setActiveIndex((i) => (i! + 1) % screenshots.length)
            }
            if (e.key === "ArrowLeft") {
                setActiveIndex((i) => (i! - 1 + screenshots.length) % screenshots.length)
            }
            if (e.key === "Escape") {
                setActiveIndex(null)
            }
        }

        window.addEventListener("keydown", handler)
        return () => window.removeEventListener("keydown", handler)
    }, [activeIndex, screenshots.length])

    return (
        <>
            <div className={styles.grid}>
                {screenshots.map((shot, i) => (
                    <div
                        key={i}
                        className={`${styles.card} ${activeIndex === i ? styles.active : ""}`}
                        onClick={() => setActiveIndex(i)}
                    >
                        {/* Native images preserve animated GIFs and intrinsic aspect ratios for variable-sized screenshots. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={shot.src} alt={shot.title} />
                        <p>{shot.src.split("/").pop()}</p>
                    </div>
                ))}
            </div>

            {active && createPortal(
                <div data-theme={theme} className={styles.modalOverlay} onClick={() => setActiveIndex(null)}>
                    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className={styles.modalClose}
                            onClick={() => setActiveIndex(null)}
                            aria-label="Close screenshot viewer"
                            title="Close"
                        >
                            <span aria-hidden="true">×</span>
                        </button>

                        <div ref={modalImageContainerRef} className={styles.modalLeft}>
                            {/* Keep the full-size animated screenshot at its natural aspect ratio in the modal. */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={active.src}
                                alt={active.title}
                                className={styles.modalImage}
                                onPointerMove={updateMagnifier}
                                onPointerEnter={updateMagnifier}
                                onPointerLeave={() => setZoomActive(false)}
                            />
                            <div
                                className={`${styles.zoomRegion} ${zoomActive ? styles.zoomRegionVisible : ''}`}
                                style={zoomRegionStyle}
                                aria-hidden="true"
                            />
                        </div>

                        <div className={styles.modalRight}>
                            <div className={`${styles.modalText} ${zoomActive ? styles.zoomActive : ''}`}>
                                <div className={styles.theModalText}>
                                    <h3>{active.src.split("/").pop()}</h3>
                                    <p>
                                        {active.desc.split('[break]').map((part, index) => (
                                            <Fragment key={index}>
                                                {index > 0 && <br />}
                                                {part}
                                            </Fragment>
                                        ))}
                                    </p>
                                </div>

                                <div ref={magnifierRef} className={styles.magnifier} role="img" aria-label={`Zoomed detail of ${active.title}`} aria-hidden={!zoomActive}>
                                    {/* Keep the zoomed source image's aspect ratio and crop to the square lens. */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={active.src} alt="" style={zoomImageStyle} />
                                    <span className={styles.magnifierHint}>Hover over image to zoom</span>
                                </div>

                                <div className={styles.thumbnailDeck} role="group" aria-label="Screenshot slideshow">
                                    {deckIndices.map(index => {
                                        const shot = screenshots[index]
                                        const isCurrent = index === activeIndex

                                        return (
                                            <button
                                                key={shot.src}
                                                type="button"
                                                className={`${styles.deckThumbnail} ${isCurrent ? styles.currentThumbnail : ''}`}
                                                onClick={() => setActiveIndex(index)}
                                                aria-label={`Show ${shot.title}${isCurrent ? ' (current screenshot)' : ''}`}
                                                aria-pressed={isCurrent}
                                                title={shot.title}
                                            >
                                                {/* Preserve support for animated screenshot thumbnails. */}
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={shot.src} alt="" />
                                            </button>
                                        )
                                    })}
                                </div>

                                <div className={styles.navButtons}>
                                    <button
                                        onClick={() =>
                                            setActiveIndex((activeIndex! - 1 + screenshots.length) % screenshots.length)
                                        }
                                    >
                                        ‹ Prev
                                    </button>

                                    <button
                                        onClick={() =>
                                            setActiveIndex((activeIndex! + 1) % screenshots.length)
                                        }
                                    >
                                        Next ›
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    )
}
