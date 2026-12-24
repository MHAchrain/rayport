import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/data'
import SpotlightCard from '../components/react-bits/SpotlightCard/SpotlightCard'
import { useMediaQuery } from '../components/useMediaQuery'

export default function Projects() {
  const disableSpotlight = useMediaQuery('(max-width: 767px), (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)')
  return (
    <section id="projects" className="studio-section projects-section">
      <div className="studio-wrap">
        <div className="section-heading">
          <div><p className="section-kicker">04 / Proyek</p><h2 className="section-title">Karya terpilih</h2></div>
          <p>Kumpulan aplikasi web dan eksplorasi UI/UX.</p>
        </div>
        <div className="project-catalog">
          {projects.map((project, index) => (
            <SpotlightCard key={project.title} className="catalog-entry" spotlightColor="var(--color-primary-900)"
              intensity={0.12} borderGlow={0.35} flare={false} disabled={disableSpotlight} data-reveal="">
              <div className="catalog-image"><img src={project.image} alt={`Preview ${project.title}`} loading="lazy" /></div>
              <div className="catalog-copy">
                <p className="row-index">{String(index + 1).padStart(2, '0')} / {project.category}</p>
                <h3>{project.title}</h3><p>{project.description}</p>
                <ul className="project-tech" aria-label="Teknologi dan metode">
                  {project.tech.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
                {project.link && project.link !== '#' &&
                  <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">
                    Buka proyek <ArrowUpRight size={17} aria-hidden="true" />
                  </a>}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
