import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

export function useNexoMotion(dialogOpen: boolean) {
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // One short introduction, never a loop or a gate to the controls.
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
        .from('.team-art .network-art', { y: 22, opacity: 0, duration: 1.05 }, 0)
        .from('.hero h1', { y: 15, opacity: 0, duration: 0.8 }, 0.08)
        .from('.hero .intro', { y: 10, opacity: 0, duration: 0.7 }, 0.18)
        .from('.hero .actions', { y: 8, opacity: 0, duration: 0.6 }, 0.28)
    })
    media.add('(pointer: fine) and (min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      const instance = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        prevent: node => Boolean(node.closest('dialog')),
      })
      lenis.current = instance
      if (document.querySelector('dialog[open]')) instance.stop()
      instance.on('scroll', ScrollTrigger.update)
      const tick = (seconds: number) => instance.raf(seconds * 1000)
      gsap.ticker.add(tick)

      const parallax = gsap.to('.hero .floating', {
        y: -22, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      })
      const refresh = () => ScrollTrigger.refresh()
      let disposed = false
      document.fonts.ready.then(() => { if (!disposed) refresh() })
      return () => {
        disposed = true
        parallax.scrollTrigger?.kill()
        gsap.ticker.remove(tick)
        instance.destroy()
        lenis.current = null
      }
    })
    return () => media.revert()
  }, [])

  useEffect(() => {
    if (dialogOpen) lenis.current?.stop()
    else lenis.current?.start()
  }, [dialogOpen])
}
