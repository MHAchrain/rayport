import { ArrowUpRight, Mail } from 'lucide-react'
import { profile, socials } from '../data/data'
import ShinyText from '../components/react-bits/ShinyText/ShinyText'
import { useReducedMotion } from '../components/useMediaQuery'
import Button from '../components/Button'
import { getSocialIcon } from '../components/Icons'

export default function Contact() {
  const reduced = useReducedMotion()
  return (
    <section id="contact" className="studio-section contact-section">
      <div className="studio-wrap contact-layout">
        <div className="contact-intro">
          <p className="section-kicker">07 / Kontak</p>
          <h2 className="section-title">{reduced ? 'Mari diskusi' :
            <ShinyText color="#f2efe9" shineColor="#ff8a8a" trigger="view" speed={1.5}>Mari diskusi</ShinyText>}</h2>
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
