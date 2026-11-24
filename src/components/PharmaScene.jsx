import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'

function Molecules() {
  const ref = useRef()
  const spheres = useMemo(() => {
    const arr = []
    for (let i = 0; i < 24; i++) {
      arr.push({
        pos: [Math.sin(i*1.3)*1.8, Math.cos(i*0.9)*1.8, Math.sin(i*0.7)*1.8],
        scale: 0.15 + (i % 5) * 0.05,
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
          <meshStandardMaterial color={i % 2 === 0 ? '#173D32' : '#B08B52'} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}

export default function PharmaScene() {
  return (
    <Canvas camera={{ position: [0,0,6], fov: 50 }} dpr={[1,1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[4,4,4]} intensity={1.2} color="#B08B52" />
      <Molecules />
    </Canvas>
  )
}
