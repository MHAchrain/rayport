import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { ExtrudeGeometry } from 'three'
import logoSource from '../assets/MHAWhite.svg?raw'

function Monogram({ pose, invalidateRef }) {
  const mesh = useRef(null)
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => {
    invalidateRef.current = invalidate
    return () => { invalidateRef.current = null }
  }, [invalidate, invalidateRef])
  useFrame(() => {
    if (!mesh.current) return
    const rotation = mesh.current.rotation
    const dx = -0.08 - pose.current.y * 0.3 - rotation.x
    const dy = pose.current.x * 0.48 - rotation.y
    rotation.x += dx * 0.14
    rotation.y += dy * 0.14
    if (Math.abs(dx) + Math.abs(dy) > 0.001) invalidate()
  })
  const geometry = useMemo(() => {
    // The first path is the filled mark in the existing brand SVG.
    const path = logoSource.match(/<path\s+d="([^"]+)"/)?.[1]
    if (!path) return null
    const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="${path}" /></svg>`)
    const shapes = svg.paths.flatMap(item => SVGLoader.createShapes(item))
    const result = new ExtrudeGeometry(shapes, {
      depth: 64, bevelEnabled: true, bevelThickness: 3, bevelSize: 3, bevelSegments: 3, curveSegments: 12
    })
    result.rotateX(Math.PI)
    result.scale(0.004, 0.004, 0.004)
    result.center()
    return result
  }, [])

  if (!geometry) return null
  return <mesh ref={mesh} geometry={geometry} rotation={[-0.08, 0, 0]}>
    <meshStandardMaterial color="#c5beb9" metalness={0.55} roughness={0.25} />
  </mesh>
}

export default function MonogramScene({ pose, invalidateRef, fallback }) {
  const primaryLight = getComputedStyle(document.documentElement).getPropertyValue('--color-primary-900').trim()
  return <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [0, 0, 5.8], fov: 38 }}
    gl={{ alpha: true, antialias: true }} fallback={fallback}>
    <ambientLight intensity={1.3} />
    <directionalLight position={[2, 4, 5]} intensity={3} color="#fff1df" />
    <directionalLight position={[-4, 1, 3]} intensity={2} color="#ffffff" />
    <pointLight position={[2, -2, 2]} intensity={25} color={primaryLight} />
    <Monogram pose={pose} invalidateRef={invalidateRef} />
  </Canvas>
}
