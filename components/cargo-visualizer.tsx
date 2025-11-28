"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import TruckModel from "./truckModel"
import CargoBox from "./cargoBox"
import WoodPallet from "./woodPallet"
import CopperWireCoilProps from "./copper_wire_coil"

interface CargoItem {
  id: string
  name: string
  weight: number
  volume: number
  position: "front" | "middle" | "rear"
}

interface Props {
  items: CargoItem[]
  selectedId: string | null
  onSelectItem: (id: string) => void
  onMoveItem: (id: string, position: "front" | "middle" | "rear") => void
}

export default function CargoVisualizer({ items, selectedId, onSelectItem, onMoveItem }: Props) {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg">3D Визуализация</CardTitle>
        <p className="text-xs text-muted-foreground mt-1">Перетяните груз между отделениями</p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="w-full h-80 rounded overflow-hidden border border-border">
          <Canvas camera={{ position: [4, 3, 6], fov: 50 }}>
            <ambientLight intensity={1} />
            <directionalLight position={[5, 5, 5]} />
            <OrbitControls target={[5, -5, -10]} />
            <Environment preset="warehouse" />

            <TruckModel />

            <WoodPallet position={[2, -5, 5]} />
            <WoodPallet position={[-2, -10.9, -4]} />

            <CopperWireCoilProps position={[2, -5, 10]} />
            <CopperWireCoilProps position={[-2, -10.5, -4]} />

            {items.map((item) => {
              const xPos =
                item.position === "front" ? -1.5 :
                  item.position === "middle" ? 0 : 1.5

              return (
                <CargoBox
                  key={item.id}
                  weight={item.weight}
                  volume={item.volume}
                  position={[xPos, 0, 0]}
                  selected={selectedId === item.id}
                />
              )
            })}
          </Canvas>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-secondary/30 p-2 rounded text-center">
            <p className="text-muted-foreground text-xs">Передняя</p>
            <p className="font-semibold text-accent">{items.filter((i) => i.position === "front").length}</p>
          </div>
          <div className="bg-secondary/30 p-2 rounded text-center">
            <p className="text-muted-foreground text-xs">Средняя</p>
            <p className="font-semibold text-accent">{items.filter((i) => i.position === "middle").length}</p>
          </div>
          <div className="bg-secondary/30 p-2 rounded text-center">
            <p className="text-muted-foreground text-xs">Задняя</p>
            <p className="font-semibold text-accent">{items.filter((i) => i.position === "rear").length}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
