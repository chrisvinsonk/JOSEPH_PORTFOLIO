import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function Molecules() {
  const ref = useRef()
  const spheres = useMemo(() => {
    const arr = []
    for (let i = 0; i < 24; i++) {
      arr.push({
        pos: [(Math.random()-0.5)*4, (Math.random()-0.5)*4, (Math.random()-0.5)*4],
        scale: 0.15 + Math.random()*0.25,
      })
    }
    return arr
  }, [])
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d*0.08 })
  return (
    <group ref={ref}>
      {spheres.map((s, i) => (
        <mesh key={i} position={s.pos}>
          <sphereGeometry args={[s.scale, 16, 16]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#438EFF' : '#4D9C96'} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}

export default function PharmaScene() {
  return (
    <Canvas camera={{ position: [0,0,6], fov: 50 }} dpr={[1,1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[4,4,4]} intensity={1.2} color="#438EFF" />
      <Molecules />
    </Canvas>
  )
}
