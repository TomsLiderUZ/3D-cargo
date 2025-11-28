"use client"

export default function CargoBox({ weight, volume, position, selected }: any) {
  const width = Math.min(volume / 15, 1)
  const height = Math.min(weight / 120, 1)
  const depth = 0.8

  return (
    <mesh position={position}>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={selected ? "#FFD700" : "#FF6B35"} />
    </mesh>
  )
}
