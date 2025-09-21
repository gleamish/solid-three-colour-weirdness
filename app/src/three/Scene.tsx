import * as THREE from "three"
import { createT, Entity, EventPlugin, plugin, Resource, S3, useFrame, useThree } from "solid-three"
import { OrbitControls } from "./controls/OrbitControls.tsx"
// import { createSignal } from "solid-js"
import { AxesHelper } from "./components/AxesHelper.tsx"

// LookAt plugin - works for all Object3D elements
const LookAtPlugin = plugin([THREE.Object3D], (element) => {
  return {
    lookAt: (target: THREE.Object3D | [number, number, number]) => {
      useFrame(() => {
        if (Array.isArray(target)) {
          element.lookAt(...target)
        } else {
          element.lookAt(target.position)
        }
      })
    },
  }
})

// Shake plugin - works for both Camera and Light elements using array syntax
const ShakePlugin = plugin([THREE.Camera, THREE.DirectionalLight, THREE.Mesh], (element) => ({
  shake: (intensity = 0.1) => {
    const originalPosition = element.position.clone()
    useFrame(() => {
      element.position.x = originalPosition.x + (Math.random() - 0.5) * intensity
      element.position.y = originalPosition.y + (Math.random() - 0.5) * intensity
      element.position.z = originalPosition.z + (Math.random() - 0.5) * intensity
    })
  },
}))

// Custom filter plugin - works for objects with a 'material' property using type guard
const MaterialPlugin = plugin(
  (element: unknown): element is THREE.Mesh => element instanceof THREE.Mesh && element.material !== undefined,
  (element) => ({
    highlight: (color: string = "yellow") => {
      const material = element.material as THREE.MeshBasicMaterial
      material.color.set(color)
    },
    setColor: (color: string) => {
      const material = element.material as THREE.MeshBasicMaterial
      material.color.setHex(parseInt(color.replace("#", ""), 16))
    },
  }),
)

// Global plugin - applies to all elements using single argument
const GlobalPlugin: {
  (element: THREE.Material): {log(message: number): void}
  (element: THREE.Mesh): {log(message: string): void}
} = plugin((element) => ({
  log: (message: string | number) => {
    console.info(`[${element.constructor.name}] ${message}`)
  },
}))

// export const {T, Canvas} = createT(THREE, [
//   // LookAtPlugin,
//   // ShakePlugin,
//   // EventPlugin,
//   // MaterialPlugin,
//   // GlobalPlugin,
// ])

export const {T, Canvas} = createT(THREE, [EventPlugin])

export function Scene() {
  const mouseButtons = {LEFT: null, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.ROTATE}

  const frustumSize = 600
  const aspect = globalThis.innerWidth / globalThis.innerHeight

  const left = 0.5 * frustumSize * aspect / -2
  const right = 0.5 * frustumSize * aspect / 2
  const top = frustumSize / 2
  const bottom = frustumSize / -2
  const near = 0
  const far = 10000

  console.log({aspect, frustumSize, left, right, top, bottom, near, far})

  return (
    <Canvas
      contexts={[EventPlugin]}
      defaultCamera={{left, right, top, bottom, near, far, up: new THREE.Vector3(0, 0, 1), position: new THREE.Vector3(0, 0, 500), zoom: 10}}
      fallback={<div>Loading 3D canvas...</div>}
      gl={{antialias: true, alpha: true}}
      scene={{fog: new THREE.Fog(0xffffff, 1, 100)}}
      raycaster={{params: {Line: {threshold: 0.1}}}}
      shadows="soft"
      orthographic={true}
      linear={false}
      flat={false}
      frameloop="always"
      style={{background: "black"}}
      onClick={(_e) => console.log("Canvas clicked")}
      onClickMissed={(_e) => console.log("Clicked empty space")}
      onPointerMove={(_e) => console.log("Pointer moved on canvas")}>
      {/*  */}

      {(() => {
        const three = useThree()

        const geometry = new THREE.BoxGeometry()
        const material = new THREE.MeshBasicMaterial({color: "red"})
        const mesh = new THREE.Mesh(geometry, material)

        three.scene.add(mesh)

        return null!
      })()}

      <OrbitControls zoomToCursor dampingFactor={1} rotateSpeed={2.0} zoomSpeed={1.2} panSpeed={1.0} mouseButtons={mouseButtons} />

      <AxesHelper />

      {/*<GeometryRenderer />*/}

      <T.DirectionalLight position={[5, 5, 5]} intensity={1} />
      <T.AmbientLight intensity={0.5} />
    </Canvas>
  )
}
