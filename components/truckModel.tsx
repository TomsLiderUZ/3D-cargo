"use client"
import { useGLTF } from "@react-three/drei"

export default function TruckModel() {
  const { scene } = useGLTF("/models/truck.glb")
  return <primitive object={scene} scale={0.9} position={[5, -5, 0]} rotation={[0, Math.PI / 1.5, 0]} />
}
