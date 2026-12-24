import { useLayoutEffect, useRef } from 'react'

export function useScrollReveals() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const element = root.current
    if (!element || !('IntersectionObserver' in window)) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const targets = [...element.querySelectorAll('[data-reveal]')]
    let observer

    const reveal = target => {
      target.dataset.revealState = 'visible'
      observer?.unobserve(target)
    }
    const setup = () => {
      observer?.disconnect()
      targets.forEach(target => delete target.dataset.revealState)
      if (motion.matches) return

      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) reveal(entry.target)
        })
      }, { rootMargin: '0px 0px -32px 0px', threshold: 0.08 })

      targets.forEach(target => {
        // Keep content already in view visible on load and history navigation.
        if (target.getBoundingClientRect().top < window.innerHeight - 32) return
        target.dataset.revealState = 'pending'
        observer.observe(target)
      })
    }
    const onFocus = event => {
      const target = event.target.closest('[data-reveal-state="pending"]')
      if (target) reveal(target)
    }

    setup()
    motion.addEventListener('change', setup)
    element.addEventListener('focusin', onFocus)
    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', setup)
      element.removeEventListener('focusin', onFocus)
      targets.forEach(target => delete target.dataset.revealState)
    }
  }, [])

  return root
}
