import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import logo from '../assets/MHAWhite.svg'
import { useReducedMotion } from './useMediaQuery'

const MonogramScene = lazy(() => import('./MonogramScene'))
const clamp = value => Math.max(-1, Math.min(1, value))

function StaticMark() {
  return <img className="monogram-static" src={logo} alt="" />
}

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <StaticMark /> : this.props.children }
}

export default function HeroMonogram() {
  const reduced = useReducedMotion()
  const stage = useRef(null)
  const pose = useRef({ x: 0, y: 0 })
  const invalidate = useRef(null)
  const drag = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.05 })
    if (stage.current) observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  const reset = () => {
    pose.current = { x: 0, y: 0 }
    drag.current = null
    invalidate.current?.()
  }
  const move = event => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (event.pointerType === 'touch') {
      if (!drag.current || drag.current.id !== event.pointerId) return
      pose.current = {
        x: clamp((event.clientX - drag.current.x) / (rect.width * 0.35)),
        y: clamp((event.clientY - drag.current.y) / (rect.height * 0.35))
      }
    } else {
      pose.current = {
        x: clamp((event.clientX - rect.left - rect.width / 2) / (rect.width / 2)),
        y: clamp((event.clientY - rect.top - rect.height / 2) / (rect.height / 2))
      }
    }
    invalidate.current?.()
  }
  return <div className="hero-monogram" aria-hidden="true">
    <div ref={stage} className="monogram-stage" onPointerMove={move}
      onPointerDown={event => {
        if (event.pointerType !== 'touch') return
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
        event.currentTarget.setPointerCapture(event.pointerId)
      }} onPointerUp={reset} onPointerCancel={reset} onPointerLeave={reset}>
      {reduced || !visible ? <StaticMark /> :
        <SceneBoundary><Suspense fallback={<StaticMark />}>
          <MonogramScene pose={pose} invalidateRef={invalidate} fallback={<StaticMark />} />
        </Suspense></SceneBoundary>}
    </div>
  </div>
}
