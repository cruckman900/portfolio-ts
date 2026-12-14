import { useEffect, useRef } from 'react'
import styles from './TechnologyBackground.module.scss'

type Props = {
    quiet?: boolean
}

/** Decorative atmosphere; pointer updates never trigger React renders. */
export default function TechnologyBackground({ quiet = false }: Props) {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const element = ref.current
        const host = element?.parentElement
        if (!element || !host || quiet) return

        const preference = window.matchMedia(
            '(min-width: 769px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
        )
        let frame = 0
        let x = 0
        let y = 0

        const reset = () => {
            cancelAnimationFrame(frame)
            frame = 0
            element.style.setProperty('--pointer-opacity', '0')
        }

        const move = (event: PointerEvent) => {
            if (!preference.matches || event.pointerType === 'touch') return

            const bounds = element.getBoundingClientRect()
            x = event.clientX - bounds.left
            y = event.clientY - bounds.top
            if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) {
                reset()
                return
            }
            if (frame) return

            frame = requestAnimationFrame(() => {
                element.style.setProperty('--pointer-x', `${x}px`)
                element.style.setProperty('--pointer-y', `${y}px`)
                element.style.setProperty('--pointer-opacity', '1')
                frame = 0
            })
        }

        host.addEventListener('pointermove', move, { passive: true })
        host.addEventListener('pointerleave', reset)
        host.addEventListener('scroll', reset, true)
        window.addEventListener('blur', reset)
        window.addEventListener('resize', reset)
        preference.addEventListener('change', reset)

        return () => {
            reset()
            host.removeEventListener('pointermove', move)
            host.removeEventListener('pointerleave', reset)
            host.removeEventListener('scroll', reset, true)
            window.removeEventListener('blur', reset)
            window.removeEventListener('resize', reset)
            preference.removeEventListener('change', reset)
        }
    }, [quiet])

    return (
        <div
            ref={ref}
            className={styles.background}
            data-quiet={quiet ? 'true' : undefined}
            aria-hidden="true"
        >
            <div className={`${styles.aurora} ${styles.teal}`} />
            <div className={`${styles.aurora} ${styles.violet}`} />
            <div className={`${styles.aurora} ${styles.blue}`} />
            <div className={styles.grid} />
            <div className={styles.nodes} />
            <div className={styles.pointer} />
        </div>
    )
}
