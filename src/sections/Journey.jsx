import { useReducedMotion, useMediaQuery } from '../components/useMediaQuery'
import ScrollReveal from '../components/react-bits/ScrollReveal/ScrollReveal'
import { experiences } from '../data/data'

export default function Journey() {
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')
  return (
    <section id="journey" className="studio-section journey-section">
      <div className="studio-wrap journey-layout">
        <div>
          <p className="section-kicker">06 / Perjalanan</p>
          {reduced || mobile
            ? <h2 className="section-title">Dari dasar pemrograman ke produk multiplatform.</h2>
            : <ScrollReveal containerClassName="section-title" enableBlur={false}
                baseOpacity={0.65} baseRotation={0} mode="enter" effect="rise">
                Dari dasar pemrograman ke produk multiplatform.
              </ScrollReveal>}
        </div>
        <ol className="journey-list">
          {experiences.map(item => <li key={item.year}>
            <span className="journey-year">{item.year}</span>
            <h3>{item.title}</h3><p>{item.description}</p>
          </li>)}
        </ol>
      </div>
    </section>
  )
}

