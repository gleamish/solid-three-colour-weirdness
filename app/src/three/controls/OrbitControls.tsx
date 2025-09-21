import { createEffect, createMemo, onCleanup } from "solid-js"
import { OrbitControls as ThreeOrbitControls} from "three-stdlib"
import { useFrame, useThree, useProps } from "solid-three"
import { whenEffect } from "../../../../solid-three/src/utils/conditionals.ts"
import { processProps } from "./process-props.ts"
import type { S3 } from "solid-three"
import type { Event } from "three"

export interface OrbitControlsProps extends S3.Props<typeof ThreeOrbitControls> {
  camera?: S3.CameraKind
  domElement?: HTMLElement
  enableDamping?: boolean
  onChange?: (e?: Event<"change", ThreeOrbitControls>) => void
  onEnd?: (e?: Event<"end", ThreeOrbitControls>) => void
  onStart?: (e?: Event<"start", ThreeOrbitControls>) => void
  regress?: boolean
  target?: S3.Vector3
  keyEvents?: boolean | HTMLElement
}

export function OrbitControls(props: OrbitControlsProps) {
  const [config, rest] = processProps(
    props,
    {
      enableDamping: true,
      keyEvents: false,
    },
    [
      "camera",
      "regress",
      "domElement",
      "keyEvents",
      "onChange",
      "onStart",
      "onEnd",
      "object",
      "dispose",
    ],
  )
  const threeContext = useThree()
  const controls = createMemo<ThreeOrbitControls>(previous => {
    previous?.dispose()
    return new ThreeOrbitControls(config.camera ?? threeContext.currentCamera)
  })

  useFrame(() => controls().update())

  whenEffect(controls, controls => controls.connect(props.domElement ?? threeContext.gl.domElement))

  createEffect(() => {
    const callback = config.onStart
    if (!callback) return
    const _controls = controls()
    _controls.addEventListener("start", callback)
    onCleanup(() => _controls.removeEventListener("start", callback))
  })
  createEffect(() => {
    const callback = config.onChange
    if (!callback) return
    const _controls = controls()
    _controls.addEventListener("change", callback)
    onCleanup(() => _controls.removeEventListener("change", callback))
  })
  createEffect(() => {
    const callback = config.onEnd
    if (!callback) return
    const _controls = controls()
    _controls.addEventListener("end", callback)
    onCleanup(() => _controls.removeEventListener("end", callback))
  })

  useProps(controls, rest)

  return null!
}
