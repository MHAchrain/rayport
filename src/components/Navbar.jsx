import { Home, FolderOpen, UserRound, Layers, Award, Route, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/data'
import Dock from './react-bits/Dock/Dock'
import { useMediaQuery } from './useMediaQuery'

const icons = [Home, UserRound, Layers, Award, FolderOpen, Route, Mail]

const dockColors = {
  '--dock-panel': 'color-mix(in srgb, var(--color-primary-100) 88%, transparent)',
  '--dock-panel-edge': 'color-mix(in srgb, var(--color-primary-900) 25%, transparent)',
  '--dock-panel-highlight': 'color-mix(in srgb, var(--color-primary-900) 12%, transparent)',
  '--dock-panel-shadow': '0 10px 30px rgba(0, 0, 0, 0.45)',
  '--dock-ink': '#d5c8c6',
  '--dock-label': 'color-mix(in srgb, var(--color-primary-200) 40%, #141414)',
  '--dock-label-ink': '#f2efe9',
}

function getCurrentSection() {
  const marker = window.innerHeight * 0.35
  let current = navLinks[0].href
  for (const link of navLinks) {
    const section = document.getElementById(link.href.slice(1))
    if (section && section.getBoundingClientRect().top <= marker) current = link.href
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = navLinks[navLinks.length - 1].href
  }
  return current
}

export default function Navbar() {
  const [current, setCurrent] = useState('#home')
  const navigation = useRef(null)
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (navigation.current) return
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        if (!navigation.current) setCurrent(getCurrentSection())
        frame = 0
      })
    }
    const finishNavigation = () => {
      if (!navigation.current) return
      window.clearTimeout(navigation.current.timer)
      navigation.current = null
      update()
    }
    const interruptKey = event => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        finishNavigation()
      }
    }
    const onHashChange = () => {
      if (navigation.current && window.location.hash !== navigation.current.href) finishNavigation()
      else update()
    }
    const onHistoryNavigation = () => {
      if (navigation.current && window.location.hash === navigation.current.href) return
      finishNavigation()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('scrollend', finishNavigation)
    window.addEventListener('wheel', finishNavigation, { passive: true })
    window.addEventListener('touchstart', finishNavigation, { passive: true })
    window.addEventListener('keydown', interruptKey)
    window.addEventListener('popstate', onHistoryNavigation)
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(navigation.current?.timer)
      window.removeEventListener('scroll', update)
      window.removeEventListener('scrollend', finishNavigation)
      window.removeEventListener('wheel', finishNavigation)
      window.removeEventListener('touchstart', finishNavigation)
      window.removeEventListener('keydown', interruptKey)
      window.removeEventListener('popstate', onHistoryNavigation)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const navigateTo = href => {
    window.clearTimeout(navigation.current?.timer)
    const target = document.getElementById(href.slice(1))
    if (!target) return
    const top = target.getBoundingClientRect().top
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    const alreadyAtTarget = (top >= 0 && top <= 110) || (href === '#contact' && atBottom)
    if (alreadyAtTarget) {
      navigation.current = null
      setCurrent(href)
      if (window.location.hash !== href) window.location.assign(href)
      return
    }
    navigation.current = {
      href,
      timer: window.setTimeout(() => {
        navigation.current = null
        setCurrent(getCurrentSection())
      }, 30000)
    }
    setCurrent(href)
    if (window.location.hash === href) {
      document.getElementById(href.slice(1))?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      })
    } else {
      window.location.assign(href)
    }
  }

  const items = navLinks.map((link, index) => {
    const Icon = icons[index]
    return {
      label: link.label,
      icon: <Icon size={20} strokeWidth={1.8} aria-hidden="true" />,
      active: current === link.href,
      fixedSize: current === link.href,
      className: current === link.href ? 'is-current' : '',
      onClick: () => navigateTo(link.href)
    }
  })

  return (
    <header className="studio-header">
      <nav className="studio-nav" aria-label="Navigasi utama">
        <div className="studio-dock">
          <Dock items={items} position="top" baseItemSize={44}
            magnification={finePointer ? 54 : 44} panelHeight={56}
            gap={finePointer ? 7 : 2} distance={95} tiles={false}
            bounce={false} accentColor="var(--color-primary-900)" showIndicators={false}
            style={dockColors} />
        </div>
      </nav>
    </header>
  )
}
