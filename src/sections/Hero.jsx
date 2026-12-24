import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/data'
import HeroMonogram from '../components/HeroMonogram'
import Button from '../components/Button'
import TextType from '../components/TextType'
import Aurora from '../components/Aurora'
import { useReducedMotion } from '../components/useMediaQuery'
import './Hero.css'

const specialties = ['Frontend Developer', 'UI/UX Designer']
const auroraColors = ['var(--color-primary-300)', 'var(--color-primary-800)', 'var(--color-primary-500)']

export default function Hero() {
  const reduced = useReducedMotion()
  return (
    <section id="home" className="portfolio-hero">
      <div className="hero-atmosphere" aria-hidden="true" />
      {!reduced && <div className="hero-aurora" aria-hidden="true">
        <Aurora colorStops={auroraColors} amplitude={0.75} blend={0.55} speed={0.35} />
      </div>}
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-name">{profile.name}.</h1>
          <div className="hero-role-field">
            <span className="sr-only">{profile.role}</span>
            <span aria-hidden="true">{reduced ? profile.role :
              <TextType as="span" text={specialties} typingSpeed={75} deletingSpeed={40}
                pauseDuration={2200} cursorCharacter="_" />}</span>
          </div>
          <p className="hero-summary">
            Saya membangun antarmuka web yang rapi, responsif, dan intuitif, dari konsep visual hingga implementasi frontend.
          </p>
          <div className="hero-actions">
            <Button variant="primary" href="#projects">Lihat Proyek <ArrowUpRight size={18} aria-hidden="true" /></Button>
            <Button variant="secondary" href="#contact">Hubungi Saya</Button>
          </div>
        </div>
        <HeroMonogram />
      </div>
      <div className="hero-bottom">
        <a href="#about"><ArrowDown size={15} aria-hidden="true" /> Scroll untuk menjelajah</a>
      </div>
    </section>
  )
}
