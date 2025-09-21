import { Component } from "solid-js"
import { Entity, useThree } from "solid-three"
import { AxesHelper as ThreeAxesHelper, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, Vector3, MeshStandardMaterial } from "three"
import { LineMaterial } from "three-stdlib"

export const AxesHelper: Component = () => {

  // Create the standard axes helper
  const axesHelper = new ThreeAxesHelper(5) // Size of 5 units

  // Create a group to hold all axis elements
  const axesGroup = new Group()
  axesGroup.add(axesHelper)

  const createArrow = (direction: Vector3, color: Color) => {
    const arrowGeometry = new CylinderGeometry(0, 0.2, 0.8, 18)
    const arrowMaterial = new MeshBasicMaterial({color: "red"})
    // const arrowMaterial = new MeshStandardMaterial({color})
    // const arrowMaterial = new LineMaterial({color: color.getHex()})
    const arrow = new Mesh(arrowGeometry)
    // const arrow = new Mesh(arrowGeometry, arrowMaterial)

    // Position the arrow at the end of the axis
    const arrowPosition = direction.clone().multiplyScalar(5.0)
    arrow.position.copy(arrowPosition)

    // Rotate the arrow to point in the right direction
    arrow.lookAt(arrowPosition.clone().add(direction))
    arrow.rotateX(Math.PI / 2) // Adjust for cylinder orientation

    axesGroup.add(arrow)
  }

  // Create arrows for X, Y, Z axes
  createArrow(new Vector3(1, 0, 0), new Color("red")) // X axis
  createArrow(new Vector3(0, 1, 0), new Color("green")) // Y axis
  createArrow(new Vector3(0, 0, 1), new Color("blue")) // Z axis

  const threeContext = useThree()
  threeContext.scene.add(axesGroup)
  return null

  // return (
  //   <>
  //     <Entity from={axesGroup} />
  //   </>
  // )
}
