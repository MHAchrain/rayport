import { ArrowUpRight, Mail } from 'lucide-react'
import { profile, socials } from '../data/data'
import ShinyText from '../components/react-bits/ShinyText/ShinyText'
import { useReducedMotion } from '../components/useMediaQuery'
import Button from '../components/Button'

export default function Contact() {
  const reduced = useReducedMotion()
  return (
    <section id="contact" className="studio-section contact-section">
      <div className="studio-wrap contact-layout">
        <div>
          <p className="section-kicker">07 / Kontak</p>
          <h2 className="section-title">{reduced ? 'Hubungi Ray' :
            <ShinyText color="#f2efe9" shineColor="#ff8a8a" trigger="view" speed={1.5}>Hubungi Ray</ShinyText>}</h2>
          <p>Terbuka untuk diskusi proyek frontend dan desain antarmuka.</p>
          <Button variant="primary" href={`mailto:${profile.email}`}>
            <Mail size={18} aria-hidden="true" /> Kirim email
          </Button>
        </div>
        <div className="contact-links">
          {socials.filter(social => social.label !== 'Email').map(social =>
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
              <span>{social.label}</span><ArrowUpRight size={18} aria-hidden="true" />
            </a>)}
        </div>
      </div>
    </section>
  )
}
