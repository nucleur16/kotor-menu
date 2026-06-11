'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { Suspense } from 'react'

// Soft radial gradient baked into a canvas texture
function makeCloudTex(): THREE.CanvasTexture {
  const S = 256
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  g.addColorStop(0,    'rgba(255,255,255,0.92)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.55)')
  g.addColorStop(0.65, 'rgba(255,255,255,0.18)')
  g.addColorStop(1,    'rgba(255,255,255,0.00)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  return new THREE.CanvasTexture(c)
}

function rnd(a: number, b: number) { return a + Math.random() * (b - a) }

interface Puff {
  x: number; y: number; z: number
  vx: number; vy: number
  scale: number; opacity: number
}

function mkCluster(
  cx: number, cy: number, cz: number,
  rx: number, ry: number, rz: number,
  n: number,
  sMin: number, sMax: number,
  oMin: number, oMax: number,
): Puff[] {
  return Array.from({ length: n }, () => ({
    x:  rnd(cx - rx, cx + rx),
    y:  rnd(cy - ry, cy + ry),
    z:  rnd(cz - rz, cz + rz),
    vx: rnd(-0.0030, 0.0030),
    vy: rnd(-0.0008, 0.0008),
    scale:   rnd(sMin, sMax),
    opacity: rnd(oMin, oMax),
  }))
}

function AnimatedClouds() {
  const texture = useMemo(() => makeCloudTex(), [])
  // Warm dark grey — matches the screenshot's grey cloud tone
  const color = useMemo(() => new THREE.Color('#3d3b3b'), [])

  const puffs = useMemo<Puff[]>(() => [
    // Primary left mass
    ...mkCluster(-9,  0.5,  0,   4,   2.5, 2,   24,  3.5, 7.5,  0.30, 0.48),
    // Lower ground fog
    ...mkCluster(-6,  -4.5, -1,  5.5, 1.8, 2.5, 18,  4,   8.5,  0.22, 0.40),
    // Far background haze
    ...mkCluster(-1,  3,   -14,  9,   4.5, 4,   22,  5.5, 11,   0.13, 0.27),
    // Upper-left wisp
    ...mkCluster(-11, 3.5,  1,   3,   1.5, 1.5, 10,  2.5, 5.5,  0.25, 0.42),
    // Faint right hint
    ...mkCluster( 8,  0,   -5,   3,   2,   2,    8,  3,   5,    0.10, 0.20),
  ], [])

  const spriteRefs = useRef<(THREE.Sprite | null)[]>(
    new Array(puffs.length).fill(null),
  )

  useFrame(() => {
    spriteRefs.current.forEach((s, i) => {
      if (!s) return
      const p = puffs[i]
      s.position.x += p.vx
      s.position.y += p.vy
      // Wrap off-screen puffs to the opposite side
      if (s.position.x < -22) { s.position.x = 14;  s.position.y = rnd(-6, 6) }
      if (s.position.x >  18) { s.position.x = -20; s.position.y = rnd(-6, 6) }
      if (s.position.y <  -10) s.position.y =  8
      if (s.position.y >   10) s.position.y = -8
    })
  })

  return (
    <>
      {puffs.map((p, i) => (
        <sprite
          key={i}
          ref={el => { spriteRefs.current[i] = el }}
          position={[p.x, p.y, p.z]}
          scale={[p.scale, p.scale, 1]}
        >
          <spriteMaterial
            map={texture}
            color={color}
            transparent
            opacity={p.opacity}
            depthWrite={false}
          />
        </sprite>
      ))}
    </>
  )
}

function Scene() {
  return (
    <>
      <Stars radius={150} depth={80} count={500} factor={1.4} saturation={0} fade speed={0.3} />
      <AnimatedClouds />
    </>
  )
}

export default function CloudScene() {
  return (
    <Canvas
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #030509 0%, #040810 60%, #03050a 100%)',
      }}
      camera={{ position: [0, 0, 14], fov: 65, near: 0.1, far: 500 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
