import type { Component } from "solid-js"
import { Scene } from "./three/Scene.tsx"

export const AppShell: Component = () => {
  return (
    <div style="height: 100vh;">
      <Scene />
    </div>
  )
}
