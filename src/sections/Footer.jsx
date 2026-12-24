import { ArrowUpRight } from 'lucide-react'
import { navLinks, profile, socials } from '../data/data'
import TextPressure from '../components/react-bits/TextPressure/TextPressure'
import { useMediaQuery, useReducedMotion } from '../components/useMediaQuery'

export default function Footer() {
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')
  return (
    <footer className="studio-footer">
      <div className="studio-wrap">
        <div className="footer-top">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <nav aria-label="Navigasi footer">
            {navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <div className="footer-socials">{socials.map(social =>
            <a key={social.label} href={social.href}>{social.label}</a>)}</div>
        </div>
        <div className="footer-wordmark">
          {reduced || mobile ? <p>{profile.name}</p> :
            <TextPressure text={profile.name} fontFamily="Roboto Flex" fontUrl=""
              textColor="#d8d3cb" pressureColor="#ff4545" italic={false} weight width
              clickRipple={false} minFontSize={24} />}
        </div>
        <a className="footer-top-link" href="#home">Kembali ke atas <ArrowUpRight size={16} /></a>
      </div>
    </footer>
  )
}
