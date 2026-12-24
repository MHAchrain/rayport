import { Home, FolderOpen, UserRound, Layers, Award, Route, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/data'
import Dock from './react-bits/Dock/Dock'
import { useMediaQuery } from './useMediaQuery'

const icons = [Home, UserRound, Layers, Award, FolderOpen, Route, Mail]

const dockColors = {
  '--dock-panel': 'rgba(30, 15, 15, 0.88)',
  '--dock-panel-edge': 'rgba(255, 112, 112, 0.25)',
  '--dock-panel-highlight': 'rgba(255, 160, 160, 0.12)',
  '--dock-panel-shadow': '0 10px 30px rgba(0, 0, 0, 0.45)',
  '--dock-ink': '#d5c8c6',
  '--dock-label': '#271515',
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
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setCurrent(getCurrentSection())
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  const items = navLinks.map((link, index) => {
    const Icon = icons[index]
    return {
      label: link.label,
      icon: <Icon size={20} strokeWidth={1.8} aria-hidden="true" />,
      active: current === link.href,
      fixedSize: current === link.href,
      className: current === link.href ? 'is-current' : '',
      onClick: () => { setCurrent(link.href); window.location.hash = link.href }
    }
  })

  return (
    <header className="studio-header">
      <nav className="studio-nav" aria-label="Navigasi utama">
        <div className="studio-dock">
          <Dock items={items} position="top" baseItemSize={44}
            magnification={finePointer ? 54 : 44} panelHeight={56}
            gap={finePointer ? 7 : 2} distance={95} tiles={false}
            bounce={false} accentColor="#ff4545" showIndicators={false}
            style={dockColors} />
        </div>
      </nav>
    </header>
  )
}
