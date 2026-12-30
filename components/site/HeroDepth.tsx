'use client'

import { useEffect, useRef } from 'react'

/** Shares the pointer position with the hero layers (`--x`, from -0.5 to 0.5), for a light depth effect. */
export default function HeroDepth() {
  const marker = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const hero = marker.current?.parentElement
    if (!hero || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const onMove = (e: PointerEvent) => hero.style.setProperty('--x', (e.clientX / innerWidth - 0.5).toFixed(3))
    hero.addEventListener('pointermove', onMove, { passive: true })
    return () => hero.removeEventListener('pointermove', onMove)
  }, [])
  return <span ref={marker} hidden />
}
