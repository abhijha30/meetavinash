import * as THREE from 'three'
import {
  block,
  type Exhibit,
  mix,
  part,
  screenMaterial,
  seatAt,
  type Workshop,
} from '@/components/landing/flight/kit'

const WIDTH = 3.15
const DEPTH = 1.66

/** Student Attendance Management System: aerial showcase with scan-line reveal. */
export function droneExhibit(workshop: Workshop): Exhibit {
  const { paints, texture } = workshop
  const group = new THREE.Group()

  const ground = new THREE.Group()
  ground.position.y = -1.15
  ground.rotation.set(0.42, -0.16, 0)
  group.add(ground)
  part(ground, block(WIDTH + 0.16, 0.16, DEPTH + 0.16, 0.07), paints.porcelain)

  // Dimmed base plate revealed cleanly into full brightness by the orange scanner.
  const baseMap = texture('/blog/images/cloud-101.jpg', 1920)
  part(
    ground,
    new THREE.PlaneGeometry(WIDTH, DEPTH).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: baseMap,
      color: 0x6b7280,
      toneMapped: false,
    }),
    0,
    0.083
  ).castShadow = false

  const cleanMap = texture('/blog/images/cloud-101.jpg', 1920)
  const cleanPlane = part(
    ground,
    new THREE.PlaneGeometry(WIDTH, DEPTH).rotateX(-Math.PI / 2),
    screenMaterial(cleanMap),
    0,
    0.087
  )
  cleanPlane.castShadow = false

  const scan = part(
    ground,
    new THREE.BoxGeometry(0.035, 0.05, DEPTH + 0.1),
    paints.glow,
    0,
    0.1
  )
  scan.castShadow = false

  const drone = new THREE.Group()
  group.add(drone)
  part(drone, block(0.62, 0.3, 1.2, 0.13), paints.porcelain)
  part(drone, block(0.46, 0.2, 0.6, 0.09), paints.graphite, 0, 0.16, -0.18)
  part(drone, block(0.3, 0.1, 0.42, 0.04), paints.vermilion, 0, 0.26, -0.2)
  part(drone, block(0.36, 0.26, 0.24, 0.1), paints.rubber, 0, -0.02, 0.64)
  const lens = part(
    drone,
    new THREE.SphereGeometry(0.13, 24, 16),
    paints.visor,
    0,
    -0.02,
    0.72
  )
  lens.scale.z = 0.7
  part(
    drone,
    new THREE.TorusGeometry(0.135, 0.022, 10, 32),
    paints.titanium,
    0,
    -0.02,
    0.75
  )

  const duct = new THREE.LatheGeometry(
    [
      [0.5, -0.14],
      [0.56, -0.15],
      [0.6, -0.08],
      [0.6, 0.08],
      [0.56, 0.16],
      [0.5, 0.14],
      [0.485, 0],
      [0.5, -0.14],
    ].map(([x = 0, y = 0]) => new THREE.Vector2(x, y)),
    44
  )
  const blade = new THREE.BoxGeometry(0.92, 0.012, 0.09)
  const blur = new THREE.MeshBasicMaterial({
    color: 0xffc7a3,
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const rotors: THREE.Group[] = []
  for (const x of [-1, 1]) {
    for (const z of [-1, 1]) {
      const arm = new THREE.Group()
      arm.position.set(x * 0.8, 0, z * 0.62)
      drone.add(arm)
      part(arm, duct, z > 0 ? paints.porcelain : paints.graphite)
      part(arm, block(1.06, 0.05, 0.07, 0.02), paints.rubber, 0, -0.1)
      part(
        arm,
        new THREE.CylinderGeometry(0.09, 0.1, 0.17, 20),
        paints.titanium,
        0,
        -0.02
      )
      const rotor = new THREE.Group()
      rotor.position.y = 0.05
      for (let i = 0; i < 3; i++)
        part(rotor, blade, paints.vermilion).rotation.set(
          0.2,
          (i * Math.PI) / 3,
          0
        )
      part(rotor, new THREE.CircleGeometry(0.47, 32).rotateX(-1.57), blur)
      arm.add(rotor)
      rotors.push(rotor)
    }
  }
  const seat = seatAt(drone, [0, 0.42, -0.12], [0.05, 0, 0], 0.66)

  return {
    group,
    seat,
    pose: 'sit',
    elevation: 0.3,
    update(story, time) {
      const wiped = THREE.MathUtils.clamp((story - 0.12) / 0.72, 0.001, 1)
      cleanPlane.scale.x = wiped
      cleanPlane.position.x = (-WIDTH * (1 - wiped)) / 2
      cleanMap.repeat.set(wiped, 1)
      cleanMap.offset.set(0, 0)
      scan.position.x = WIDTH * (wiped - 0.5)
      scan.visible = wiped < 0.995
      drone.position.set(
        mix(-0.75, 0.6, story) + Math.sin(time * 0.7) * 0.06,
        0.62 + Math.sin(time * 1.4) * 0.07,
        0.1
      )
      drone.rotation.set(
        0.13 + Math.sin(time * 1.1) * 0.03,
        mix(0.55, 0.1, story),
        -0.14 + Math.sin(time * 0.9) * 0.05
      )
      for (const [i, rotor] of rotors.entries())
        rotor.rotation.y = time * (i % 2 ? 31 : -31)
    },
  }
}
