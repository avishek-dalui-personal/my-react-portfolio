
import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const ParticleField = () => {

  const pointsRef = useRef()

  const particles = React.useMemo(() => {
    const positions = new Float32Array(1500 * 3)

    for (let i = 0; i < positions.length; i++) {
      positions[i] = (Math.random() - 0.5) * 12
    }

    return positions
  }, [])

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04
      pointsRef.current.rotation.x += delta * 0.02
    }
  })

  return (
    <Points
      ref={pointsRef}
      positions={particles}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        color="#C8FF5A"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  )
}

const ThreeBackground = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">

      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false }}
      >
        <ParticleField />
      </Canvas>

    </div>
  )
}

export default ThreeBackground
