'use client'

import dynamic from 'next/dynamic'
import MenuPanel from './components/MenuPanel'

// Load Three.js scene client-side only (no SSR)
const CloudScene = dynamic(() => import('./components/CloudScene'), {
  ssr: false,
  loading: () => null,
})

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden">
      {/* 3D background */}
      <CloudScene />

      {/* UI overlay */}
      <div className="absolute inset-0 flex items-center">
        <MenuPanel />
      </div>
    </main>
  )
}
