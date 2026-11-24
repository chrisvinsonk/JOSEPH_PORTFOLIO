import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Points, PointMaterial } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function NetworkSphere() {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(1200 * 3)
    for (let i = 0; i < 1200; i++) {
      const r = 2.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i*3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i*3+2] = r * Math.cos(phi)
    }
    return arr
  }, [])
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.12
      ref.current.rotation.x += delta * 0.04
    }
  })
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#438EFF" size={0.04} sizeAttenuation depthWrite={false} opacity={0.9} />
    </Points>
  )
}

function ConnectionLines() {
  const ref = useRef()
  const lines = useMemo(() => {
    const pts = []
    for (let i = 0; i < 40; i++) {
      const a = new THREE.Vector3((Math.random()-0.5)*4, (Math.random()-0.5)*4, (Math.random()-0.5)*4)
      const b = new THREE.Vector3((Math.random()-0.5)*4, (Math.random()-0.5)*4, (Math.random()-0.5)*4)
      pts.push(a, b)
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    return geo
  }, [])
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y -= delta * 0.06 })
  return (
    <lineSegments ref={ref} geometry={lines}>
      <lineBasicMaterial color="#4D9C96" transparent opacity={0.25} />
    </lineSegments>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5,5,5]} intensity={1.2} color="#438EFF" />
      <NetworkSphere />
      <ConnectionLines />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
    </Canvas>
  )
}
