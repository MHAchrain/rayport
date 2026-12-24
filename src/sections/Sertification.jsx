import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { sertificates } from '../data/data'
import TiltedCard from '../components/react-bits/TiltedCard/TiltedCard'
import { useReducedMotion, useMediaQuery } from '../components/useMediaQuery'

export default function Sertification() {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  return (
    <section id="sertif" className="studio-section certificate-section">
      <div className="studio-wrap">
        <p className="section-kicker">03 / Sertifikat</p>
        <h2 className="section-title">Arsip sertifikat</h2>
        <div className="certificate-grid">
          {sertificates.map((certificate, index) => <article key={certificate.image}>
            {reduced || mobile
              ? <button className="certificate-static" onClick={() => setSelected(certificate)} type="button">
                  <img src={certificate.image} alt={`Lihat ${certificate.title}`} loading="lazy" />
                </button>
              : <TiltedCard imageSrc={certificate.image} altText={certificate.title}
                  captionText={certificate.title} containerHeight="auto" imageHeight="180px"
                  imageWidth="100%" radius={8} rotateAmplitude={5} scaleOnHover={1.01}
                  gyroscope={false} intro={false} showTooltip={false} flipOnClick={false}
                  onClick={() => setSelected(certificate)} />}
            <p className="row-index">{String(index + 1).padStart(2, '0')} / {certificate.category}</p>
            <h3>{certificate.title}</h3>
            <p>{certificate.description}</p>
          </article>)}
        </div>
      </div>
      <dialog ref={dialog} className="certificate-dialog" onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close() }}>
        {selected && <>
          <button type="button" onClick={() => dialog.current.close()} aria-label="Tutup sertifikat"><X /></button>
          <img src={selected.image} alt={selected.title} />
          <p>{selected.title}</p>
        </>}
      </dialog>
    </section>
  )
}
