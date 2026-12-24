import { useEffect, useRef, useState } from 'react'
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { sertificates } from '../data/data'
import TiltedCard from '../components/react-bits/TiltedCard/TiltedCard'
import { useReducedMotion, useMediaQuery } from '../components/useMediaQuery'

function CertificateCard({ certificate, reduced, mobile, onPreview, order }) {
  const [flipped, setFlipped] = useState(false)
  const back = (
    <div className="certificate-back">
      <h3>{certificate.title}</h3>
      <p>{certificate.description}</p>
    </div>
  )
  return (
    <article className="certificate-card" data-reveal style={{ '--reveal-order': order }}>
      <div className="certificate-card-header">
        <span className="certificate-category">{certificate.category}</span>
        <button className="certificate-preview" type="button" onClick={onPreview}
          aria-label={`Lihat sertifikat ${certificate.title}`}>
          <Maximize2 size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="certificate-visual">
      {reduced
        ? <button className="certificate-reduced" type="button" aria-pressed={flipped}
            aria-label={flipped ? `Kembali ke gambar. ${certificate.title}. ${certificate.description}` : `Balik kartu ${certificate.title}`}
            onClick={() => setFlipped(!flipped)}>
            {flipped ? back : <>
              <img src={certificate.image} alt="" loading="lazy" />
              <span className="certificate-flip-hint" aria-hidden="true"><RotateCcw size={14} /></span>
            </>}
          </button>
        : <TiltedCard imageSrc={certificate.image} altText={certificate.title}
            captionText={flipped ? `Kembali ke gambar. ${certificate.title}. ${certificate.description}` : `Balik kartu ${certificate.title}`}
            className="certificate-tilt"
            containerHeight="auto" imageHeight="100%" imageWidth="100%"
            radius={10} rotateAmplitude={mobile ? 0 : 7} scaleOnHover={1}
            parallax={0} glare={mobile ? 0 : 0.2} gyroscope={false} intro={false}
            showTooltip={false} backContent={back} flipOnClick
            flipped={flipped} onFlip={setFlipped}>
            <span className="certificate-flip-hint" aria-hidden="true"><RotateCcw size={14} /></span>
          </TiltedCard>}
      </div>
    </article>
  )
}

export default function Sertification() {
  const [selected, setSelected] = useState(null)
  const [closing, setClosing] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const dialog = useRef(null)
  const imageViewport = useRef(null)
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(() => dialog.current?.close(), 160)
    return () => window.clearTimeout(timer)
  }, [closing])

  useEffect(() => {
    if (!zoomed || !imageViewport.current) return
    const viewport = imageViewport.current
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2
  }, [zoomed])

  const requestClose = () => {
    if (reduced) dialog.current?.close()
    else setClosing(true)
  }

  return (
    <section id="sertif" className="studio-section certificate-section">
      <div className="studio-wrap">
        <p className="section-kicker">03 / Sertifikat</p>
        <h2 className="section-title">Arsip sertifikat</h2>
        <div className="certificate-grid">
          {sertificates.map((certificate, index) =>
            <CertificateCard key={certificate.image} certificate={certificate}
              reduced={reduced} mobile={mobile} order={index % 3} onPreview={() => setSelected(certificate)} />)}
        </div>
      </div>
      <dialog ref={dialog} className="certificate-dialog" aria-labelledby="certificate-dialog-title"
        data-closing={closing ? '' : undefined}
        onCancel={event => { event.preventDefault(); requestClose() }}
        onClose={() => { setSelected(null); setClosing(false); setZoomed(false) }}
        onClick={event => { if (event.target === event.currentTarget) requestClose() }}>
        {selected && <>
          <div className="certificate-dialog-actions">
            <button type="button" onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}
              aria-label={zoomed ? 'Kecilkan gambar' : 'Perbesar gambar'}>
              {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
            </button>
            <button type="button" onClick={requestClose} aria-label="Tutup sertifikat"><X size={20} /></button>
          </div>
          <div ref={imageViewport} className={`certificate-image-viewport${zoomed ? ' is-zoomed' : ''}`}
            tabIndex={zoomed ? 0 : undefined} aria-label={zoomed ? 'Area gambar diperbesar' : undefined}>
            <img src={selected.image} alt={selected.title} />
          </div>
          <p id="certificate-dialog-title">{selected.title}</p>
        </>}
      </dialog>
    </section>
  )
}
