import { ArrowUpRight, Mail } from 'lucide-react'
import { profile, socials } from '../data/data'
import ShinyText from '../components/react-bits/ShinyText/ShinyText'
import Aurora from '../components/Aurora'
import { useReducedMotion } from '../components/useMediaQuery'
import Button from '../components/Button'
import { getSocialIcon } from '../components/Icons'

const auroraColors = ['var(--color-primary-300)', 'var(--color-primary-700)', 'var(--color-primary-500)']

export default function Contact() {
  const reduced = useReducedMotion()
  return (
    <section id="contact" className="studio-section contact-section">
      {!reduced && <div className="contact-aurora" aria-hidden="true">
        <Aurora colorStops={auroraColors} amplitude={0.65} blend={0.65} speed={0.25} />
      </div>}
      <div className="studio-wrap contact-layout">
        <div className="contact-intro">
          <p className="section-kicker">07 / Kontak</p>
          <h2 className="section-title">{reduced ? 'Mari diskusi' :
            <ShinyText color="#f2efe9" shineColor="var(--color-primary-900)" trigger="view" speed={1.5}>Mari diskusi</ShinyText>}</h2>
          <p>Terbuka untuk diskusi proyek frontend dan UI/UX.</p>
          <Button variant="primary" href={`mailto:${profile.email}`}>
            <Mail size={18} aria-hidden="true" /> Kirim email
          </Button>
        </div>
        <nav className="contact-links" aria-label="Media sosial">
          {socials.filter(social => social.label !== 'Email').map((social, index) => {
            const Icon = getSocialIcon(social.icon)
            return <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer"
              data-reveal style={{ '--reveal-order': index }}>
              <span className="contact-social">
                {Icon && <Icon size={20} aria-hidden="true" />}
                <span>{social.label}<small>{social.handle}</small></span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          })}
        </nav>
      </div>
    </section>
  )
}
