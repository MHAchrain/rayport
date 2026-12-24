import { ArrowUp } from 'lucide-react'
import { profile } from '../data/data'

export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="studio-wrap footer-top">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="footer-back-top">
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
