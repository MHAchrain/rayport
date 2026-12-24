import { useReducedMotion } from '../components/useMediaQuery'
import ScrollReveal from '../components/react-bits/ScrollReveal/ScrollReveal'
import { experiences } from '../data/data'

export default function Journey() {
  const reduced = useReducedMotion()
  return (
    <section id="journey" className="studio-section journey-section">
      <div className="studio-wrap journey-layout">
        <div className="journey-intro">
          <p className="section-kicker">06 / Perjalanan</p>
          {reduced
            ? <h2 className="section-title">Dari dasar pemrograman ke produk multiplatform.</h2>
            : <ScrollReveal containerClassName="section-title" enableBlur={false}
                baseOpacity={0.65} baseRotation={0} mode="enter" effect="rise">
                Dari dasar pemrograman ke produk multiplatform.
              </ScrollReveal>}
        </div>
        <ol className="journey-list">
          {experiences.map((item, index) => <li key={item.year} data-reveal style={{ '--reveal-order': index }}>
            <span className="journey-year">{item.year}</span>
            <div className="journey-copy">
              <h3>{item.title}</h3><p>{item.description}</p>
            </div>
          </li>)}
        </ol>
      </div>
    </section>
  )
}

