"use client"
import { useGLTF } from "@react-three/drei"
import { useMemo } from "react"

export default function CopperWireCoilProps({ position }: { position: any }) {
    const { scene } = useGLTF("/models/copper_wire_coil.glb")

    const clonedScene = useMemo(() => scene.clone(), [scene])

    return (
        <primitive
            object={clonedScene}
            scale={16}
            position={position}
            rotation={[Math.PI / 2, 0, 0]}
        />
    )
}
