import { createElement } from 'react'
import { skillGroups, skills } from '../data/data'
import { getIconColor, getSocialIcon } from '../components/Icons'
import LogoLoop from '../components/react-bits/LogoLoop/LogoLoop'
import { useReducedMotion } from '../components/useMediaQuery'

const logos = skills.map(skill => {
  const Icon = getSocialIcon(skill.icon)
  return {
    ariaLabel: skill.name,
    node: Icon ? createElement(Icon, { size: 30, color: getIconColor(skill.icon) }) : <span>{skill.name}</span>
  }
})

export default function Skills() {
  const reduced = useReducedMotion()
  return (
    <section id="skills" className="studio-section skills-section">
      <div className="studio-wrap">
        <p className="section-kicker">02 / Keterampilan</p>
        <h2 className="section-title">Kemampuan & alat kerja</h2>
        <div className="skill-rows">
          {skillGroups.map((group, index) => <article key={group.title} className="skill-row"
            data-reveal style={{ '--reveal-order': index % 3 }}>
            <span className="row-index">0{index + 1}</span>
            <h3>{group.title}</h3>
            <div><p>{group.description}</p><p className="skill-terms">{group.items.join(' / ')}</p></div>
          </article>)}
        </div>
        <div className="skill-logo-strip" aria-label="Teknologi yang digunakan">
          {reduced ? skills.map(skill => <span key={skill.name}>{skill.name}</span>) :
            <LogoLoop logos={logos} speed={35} logoHeight={30} gap={42} pauseOnHover
              ariaLabel="Teknologi yang digunakan" />}
        </div>
      </div>
    </section>
  )
}
