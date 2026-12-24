import { Component, lazy, Suspense } from 'react'
import { profile, aboutPoints, logos } from '../data/data'
import { useReducedMotion } from '../components/useMediaQuery'
import ScrollReveal from '../components/react-bits/ScrollReveal/ScrollReveal'
import backCard from '../assets/MHADarkRed.png'

const Lanyard = lazy(() => import('../components/Lanyard'))

class LanyardBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function ProfileCard() {
  return <div className="profile-static">
    <img src={profile.photo} alt={`Foto ${profile.name}`} />
    <div><img src={logos.logoWhite} alt="" /><span>{profile.name}<small>{profile.role}</small></span></div>
  </div>
}

export default function About() {
  const reduced = useReducedMotion()
  return (
    <section id="about" className="studio-section about-section">
      <div className="studio-wrap about-layout">
        <div className="about-intro">
          <p className="section-kicker">01 / Tentang saya</p>
          {reduced ? <h2 className="section-title">{profile.role}</h2> :
            <ScrollReveal containerClassName="section-title" enableBlur={false}
              baseOpacity={0.65} baseRotation={0} mode="enter" effect="rise">
              {profile.role}
            </ScrollReveal>}
          <p className="section-description" data-reveal>
            Saya {profile.nickname}. Saya mengembangkan antarmuka digital yang rapi, konsisten, dan intuitif.
            Saat ini saya aktif mengerjakan proyek akademis dan pribadi dengan perhatian pada detail visual
            dan kenyamanan pengguna.
          </p>
        </div>
        <div className="lanyard-stage">
          {reduced ? <ProfileCard /> :
            <LanyardBoundary fallback={<ProfileCard />}>
              <Suspense fallback={<ProfileCard />}>
                <Lanyard position={[0, 0, 12]} gravity={[0, -35, 0]} fov={18} transparent idleSwing
                  frontImage={profile.photo} backImage={backCard} imageFit="cover" lanyardWidth={0.8} />
              </Suspense>
            </LanyardBoundary>}
        </div>
        <ul className="about-points">{aboutPoints.map((point, index) =>
          <li key={point} data-reveal style={{ '--reveal-order': index }}>{point}</li>)}</ul>
      </div>
    </section>
  )
}
