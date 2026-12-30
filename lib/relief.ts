import {
  CanvasTexture, Color, DirectionalLight, Fog, GridHelper, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, ACESFilmicToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Scene,
  ShadowMaterial, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

/** Goals shown per team, from 0 to 5. */
const SIZE = 6
const FLAT = 0.06
const TALLEST = 3.1
/** Widest turn the mouse can give, in radians. The framing accounts for it. */
const MAX_YAW = 0.08
const COLORS = { home: new Color('#4f7dff'), draw: new Color('#e9edf6'), away: new Color('#ff7f66') }

export type Match = { home: string; away: string; scores: number[][]; best: number }

function drawText(text: string, width: number, size: number, family: string) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = 160
  const ctx = canvas.getContext('2d')!
  const setFont = (px: number) => { ctx.font = `600 ${px}px ${family}` }
  setFont(size)
  const measured = ctx.measureText(text).width
  if (measured > width - 20) setFont((size * (width - 20)) / measured)
  ctx.fillStyle = '#f3f6ff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, width / 2, 84)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/**
 * Score probabilities as a 3D relief: one block per score, its height is the probability.
 * The canvas is transparent and `area` is the box, laid out by CSS, that the relief must fit in.
 * Frames are only drawn while something moves.
 */
export async function createRelief(canvas: HTMLCanvasElement, area: HTMLElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const maxYaw = !still && matchMedia('(pointer: fine)').matches ? MAX_YAW : 0
  const family = getComputedStyle(document.body).fontFamily
  await document.fonts.load(`600 96px ${family}`)

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.5

  const scene = new Scene()
  scene.fog = new Fog(getComputedStyle(document.body).backgroundColor, 13, 24)
  const camera = new PerspectiveCamera(29, 1, 0.1, 60)
  camera.position.set(9.5, 8.2, 11.5)
  camera.lookAt(0.5, 0.5, 0.6)
  const board = new Group()
  scene.add(board)

  const floor = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.45 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  const grid = new GridHelper(40, 40, '#2a3c86', '#1c2a63')
  grid.position.y = 0.004
  scene.add(floor)
  board.add(grid)

  const key = new DirectionalLight('#ffe3c4', 3.4)
  key.position.set(-5, 9, 3.5)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 })
  key.shadow.radius = 5
  key.shadow.normalBias = 0.06
  const rim = new DirectionalLight('#8fdcff', 2.2)
  rim.position.set(6, 3, -7)
  scene.add(new HemisphereLight('#a9c0ff', '#0a1230', 0.9), key, rim)

  const box = new RoundedBoxGeometry(0.84, 1, 0.84, 5, 0.07)
  const blocks = Array.from({ length: SIZE * SIZE }, (_, index) => {
    const home = Math.floor(index / SIZE)
    const away = index % SIZE
    const color = home > away ? COLORS.home : home === away ? COLORS.draw : COLORS.away
    const material = new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0, roughness: 0.38, metalness: 0.05 })
    const mesh = new Mesh(box, material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.position.set(away - 2.5, 0, home - 2.5)
    board.add(mesh)
    return { mesh, material, color, home, away, height: FLAT, target: FLAT }
  })

  const addLabel = (text: string, pixels: number, size: number, width: number, height: number, x: number, z: number, turn = 0) => {
    const material = new MeshBasicMaterial({ map: drawText(text, pixels, size, family), transparent: true, depthWrite: false, toneMapped: false })
    const mesh = new Mesh(new PlaneGeometry(width, height), material)
    mesh.rotation.set(-Math.PI / 2, 0, turn)
    mesh.position.set(x, 0.02, z)
    board.add(mesh)
    return (next: string) => {
      material.map?.dispose()
      material.map = drawText(next, pixels, size, family)
    }
  }
  for (let goals = 0; goals < SIZE; goals++) {
    addLabel(String(goals), 160, 96, 0.8, 0.8, goals - 2.5, 3.35)
    addLabel(String(goals), 160, 96, 0.8, 0.8, 3.35, goals - 2.5)
  }
  const setAway = addLabel('', 960, 120, 5.6, 0.93, 0, 4.2)
  const setHome = addLabel('', 960, 120, 5.6, 0.93, 4.2, 0, Math.PI / 2)

  // Points that must stay visible whatever the match and the pointer position.
  const corners = [
    [-3, 0, -3], [-2.8, 0, 4.6], [4.6, 0, -2.8], [2.8, 0, 4.6], [4.6, 0, 2.8],
    [-2, TALLEST, -2], [0, TALLEST, -2], [-2, TALLEST, 0], [0, TALLEST, 0],
  ].flatMap(([x, y, z]) => [-maxYaw, 0, maxYaw].map((yaw) => new Vector3(x, y, z).applyAxisAngle(new Vector3(0, 1, 0), yaw)))

  let yaw = 0
  let targetYaw = 0
  let frame = 0

  const render = () => {
    let moving = false
    for (const block of blocks) {
      const gap = block.target - block.height
      if (Math.abs(gap) > 0.002) {
        block.height += still ? gap : gap * 0.12
        moving = true
      } else block.height = block.target
      block.mesh.scale.y = block.height
      block.mesh.position.y = block.height / 2
    }
    if (Math.abs(targetYaw - yaw) > 0.0005) {
      yaw += (targetYaw - yaw) * 0.08
      moving = true
    }
    board.rotation.y = yaw
    renderer.render(scene, camera)
    frame = moving ? requestAnimationFrame(render) : 0
  }
  const wake = () => { frame ||= requestAnimationFrame(render) }

  const fit = () => {
    const view = canvas.getBoundingClientRect()
    const goal = area.getBoundingClientRect()
    if (!view.width || !goal.width) return
    renderer.setSize(view.width, view.height, false)
    camera.aspect = view.width / view.height
    camera.clearViewOffset()
    camera.updateMatrixWorld()
    const points = corners.map((corner) => {
      const p = corner.clone().project(camera)
      return [((p.x + 1) / 2) * view.width, ((1 - p.y) / 2) * view.height]
    })
    const [xs, ys] = [points.map((p) => p[0]), points.map((p) => p[1])]
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    const zoom = Math.min(goal.width / (right - left), goal.height / (bottom - top))
    camera.setViewOffset(
      view.width, view.height,
      (left + right) / 2 - (goal.left - view.left + goal.width / 2) / zoom,
      (top + bottom) / 2 - (goal.top - view.top + goal.height / 2) / zoom,
      view.width / zoom, view.height / zoom,
    )
    wake()
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    targetYaw = (event.clientX / innerWidth - 0.5) * 2 * maxYaw
    wake()
  }
  const resize = new ResizeObserver(fit)
  resize.observe(canvas)
  resize.observe(area)
  if (maxYaw) canvas.parentElement!.addEventListener('pointermove', onPointer, { passive: true })
  fit()

  return {
    show({ home, away, scores, best }: Match) {
      for (const block of blocks) {
        const share = scores[block.home][block.away] / best
        block.target = FLAT + share * TALLEST
        block.material.color.copy(block.color).multiplyScalar(0.5 + 0.5 * Math.sqrt(share))
        block.material.emissiveIntensity = share === 1 ? 0.32 : 0
      }
      setHome(home)
      setAway(away)
      wake()
    },
    destroy() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      canvas.parentElement?.removeEventListener('pointermove', onPointer)
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return
        object.geometry.dispose()
        object.material.map?.dispose()
        object.material.dispose()
      })
      renderer.dispose()
    },
  }
}
