"use client"
import { useGLTF } from "@react-three/drei"
import { useMemo } from "react"

export default function WoodPallet({ position }: { position: any }) {
  const { scene } = useGLTF("/models/wood_pallet.glb")

  const clonedScene = useMemo(() => scene.clone(), [scene])

  return (
    <primitive
      object={clonedScene}
      scale={1.6}
      position={position}
      rotation={[0, Math.PI / 1.5, 0]}
    />
  )
}
