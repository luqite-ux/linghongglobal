import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export type SceneConfig = { process: number; gauge: number }

export type SceneControls = {
  setConfig: (c: SceneConfig) => void
  setStage: (stage: number, playing: boolean) => void
  setPlaying: (playing: boolean) => void
  dispose: () => void
}

const STAGE_SECONDS = 5
const THICKNESS = [0.07, 0.12, 0.19, 0.23]
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)

const mat = (color: number, metalness: number, roughness: number) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness })

function plateGeometry(len: number, wid: number, th: number, holes: { x: number; y: number; r: number }[]) {
  const shape = new THREE.Shape()
  shape.moveTo(0, -wid / 2)
  shape.lineTo(len, -wid / 2)
  shape.lineTo(len, wid / 2)
  shape.lineTo(0, wid / 2)
  shape.closePath()
  holes.forEach((h) => {
    const p = new THREE.Path()
    p.absarc(h.x, h.y, h.r, 0, Math.PI * 2, true)
    shape.holes.push(p)
  })
  const g = new THREE.ExtrudeGeometry(shape, { depth: th, bevelEnabled: false, curveSegments: 28 })
  g.rotateX(-Math.PI / 2)
  return g
}

type Part = { root: THREE.Group; update: (stage: number, t: number) => void }

function buildBarPart(processIdx: number, th: number): Part {
  const copper = mat(0xb87333, 0.85, 0.32)
  const root = new THREE.Group()
  const L1 = 1.8
  const L2 = 1.1
  const L3 = 0.8
  const w = 0.8

  const A = new THREE.Group()
  A.add(new THREE.Mesh(plateGeometry(L1, w, th, [{ x: 0.3, y: 0, r: 0.14 }]), copper))
  const B = new THREE.Group()
  B.position.x = L1
  B.add(new THREE.Mesh(plateGeometry(L2, w, th, []), copper))
  const C = new THREE.Group()
  C.position.x = L2
  C.add(new THREE.Mesh(plateGeometry(L3, w, th, [{ x: L3 - 0.3, y: 0, r: 0.14 }]), copper))
  B.add(C)
  A.add(B)
  root.add(A)

  const jackets: THREE.Object3D[] = []
  if (processIdx === 0 || processIdx === 1) {
    const vulc = processIdx === 0
    const jt = vulc ? 0.09 : 0.035
    const radius = vulc ? 0.07 : 0.03
    const color = vulc ? 0xea6a1f : 0xd9431f
    const jm = mat(color, 0.05, vulc ? 0.35 : 0.2)
    const aLen = L1 - 0.65 + jt
    const jA = new THREE.Mesh(new RoundedBoxGeometry(aLen, th + jt * 2, w + jt * 2, 4, radius), jm)
    jA.position.set(0.65 + aLen / 2, th / 2, 0)
    A.add(jA)
    const bLen = L2 - 0.2 + jt
    const jB = new THREE.Mesh(new RoundedBoxGeometry(bLen, th + jt * 2, w + jt * 2, 4, radius), jm)
    jB.position.set(-jt + bLen / 2, th / 2, 0)
    B.add(jB)
    jackets.push(jA, jB)
  } else {
    const housing = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.24, 1.5, 4, 0.05), mat(0x1c1c1f, 0.1, 0.55))
    housing.position.set(0.95, th * 0.5 + 0.08, 0)
    A.add(housing)
    jackets.push(housing)
    const nutMat = mat(0xb87333, 0.85, 0.32)
    ;[
      [0.4, 0.62],
      [0.4, -0.62],
      [1.5, 0.62],
      [1.5, -0.62],
    ].forEach(([x, z]) => {
      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 24), nutMat)
      nut.position.set(x, 0.2, z)
      A.add(nut)
      jackets.push(nut)
    })
  }

  return {
    root,
    update(stage, t) {
      const p = stage === 0 ? 0 : stage === 1 ? ease(t) : 1
      B.rotation.z = p * (Math.PI / 2)
      C.rotation.z = -p * (Math.PI / 2)
      root.position.x = -1.9 + p * 0.7
      const j = stage < 2 ? 0 : stage === 2 ? 0.38 + 0.62 * ease(clamp01(t * 2.2)) : 1
      jackets.forEach((m) => {
        m.visible = j > 0.01
        m.scale.setScalar(Math.max(j, 0.001))
      })
    },
  }
}

function buildPlatePart(th: number): Part {
  const steel = mat(0xa8adb5, 0.8, 0.35)
  const root = new THREE.Group()
  const len = 2.8
  const wid = 1.9
  root.add(
    new THREE.Mesh(
      plateGeometry(len, wid, th, [
        { x: 1.4, y: 0, r: 0.3 },
        { x: 0.35, y: 0.6, r: 0.1 },
        { x: 2.45, y: -0.6, r: 0.1 },
      ]),
      steel,
    ),
  )
  const ribs = new THREE.Group()
  ;[0.55, 1.0, 1.8, 2.25].forEach((x) => {
    const g = new THREE.BoxGeometry(0.1, 0.12, 1.5)
    g.translate(0, 0.06, 0)
    const m = new THREE.Mesh(g, steel)
    m.position.set(x, th, 0)
    ribs.add(m)
  })
  ;[-0.7, 0.7].forEach((z) => {
    const g = new THREE.BoxGeometry(2.0, 0.12, 0.1)
    g.translate(0, 0.06, 0)
    const m = new THREE.Mesh(g, steel)
    m.position.set(1.4, th, z)
    ribs.add(m)
  })
  root.add(ribs)
  const nutMat = mat(0xb87333, 0.85, 0.32)
  const nuts: THREE.Object3D[] = []
  ;[
    [0.2, 0.8],
    [0.2, -0.8],
    [2.6, 0.8],
    [2.6, -0.8],
  ].forEach(([x, z]) => {
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 24), nutMat)
    n.position.set(x, th + 0.15, z)
    root.add(n)
    nuts.push(n)
  })
  root.position.x = -1.4
  return {
    root,
    update(stage, t) {
      const p = stage === 0 ? 0.001 : stage === 1 ? Math.max(0.001, ease(t)) : 1
      ribs.scale.y = p
      const j = stage < 2 ? 0 : stage === 2 ? ease(clamp01(t * 1.2)) : 1
      nuts.forEach((n) => {
        n.visible = j > 0.01
        n.scale.setScalar(Math.max(j, 0.001))
      })
    },
  }
}

export function createStampingScene(container: HTMLElement, onAdvance: () => void): SceneControls {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0xffffff, 0)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.touchAction = 'pan-y'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.75

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
  const camDir = new THREE.Vector3(7.5, 5.4, 8.8)
  const target = new THREE.Vector3(0, 1.0, 0)

  const hemi = new THREE.HemisphereLight(0xffffff, 0xf1efe8, 0.5)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight(0xffffff, 2.1)
  sun.position.set(5, 9, 4)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.left = -7
  sun.shadow.camera.right = 7
  sun.shadow.camera.top = 7
  sun.shadow.camera.bottom = -7
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 30
  sun.shadow.radius = 5
  sun.shadow.bias = -0.0004
  scene.add(sun)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.ShadowMaterial({ opacity: 0.13 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const world = new THREE.Group()
  scene.add(world)

  const BED_TOP = 0.14
  const body = mat(0xd9d4c5, 0.25, 0.55)
  const bedMat = mat(0xeceae4, 0.2, 0.6)
  const bed = new THREE.Mesh(new THREE.BoxGeometry(6.4, BED_TOP, 2.6), bedMat)
  bed.position.y = BED_TOP / 2
  world.add(bed)
  const slab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, 2.3), mat(0x22262b, 0.3, 0.45))
  slab.position.y = BED_TOP + 0.05
  world.add(slab)

  const press = new THREE.Group()
  ;[-2.9, 2.9].forEach((x) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3.3, 0.9), body)
    col.position.set(x, BED_TOP + 1.65, -0.2)
    press.add(col)
  })
  const crown = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.55, 1.25), body)
  crown.position.set(0, BED_TOP + 3.55, -0.2)
  press.add(crown)
  const band = new THREE.Mesh(new THREE.BoxGeometry(6.42, 0.05, 2.62), mat(0xf5b800, 0.1, 0.6))
  band.position.y = BED_TOP + 0.01
  press.add(band)
  const ram = new THREE.Group()
  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.6, 0.6), body)
  stem.position.y = 1.0
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.35, 1.05), mat(0x6b7280, 0.7, 0.4))
  head.position.y = 0.175
  ram.add(stem, head)
  ram.position.x = 0
  press.add(ram)
  world.add(press)

  const cmm = new THREE.Group()
  const white = mat(0xf4f4f2, 0.1, 0.4)
  ;[-1.35, 1.35].forEach((z) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.34, 2.5, 0.34), white)
    leg.position.set(0, 1.4, z)
    cmm.add(leg)
  })
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 3.1), mat(0x2b2f36, 0.3, 0.5))
  beam.position.set(0, 2.65, 0)
  cmm.add(beam)
  const carriage = new THREE.Group()
  const quill = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.9, 0.16), white)
  quill.position.set(0, -0.95, 0)
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xdc2626, emissiveIntensity: 0.6 }))
  tip.position.set(0, -1.95, 0)
  carriage.add(quill, tip)
  carriage.position.set(0.1, 2.65, 0)
  cmm.add(carriage)
  world.add(cmm)

  const liftGroup = new THREE.Group()
  world.add(liftGroup)

  let part: Part | null = null
  let cfg: SceneConfig = { process: 0, gauge: 1 }
  let stage = 0
  let t = 0
  let playing = true
  let advancing = false
  let visible = true
  let az = 0
  let dragging = false
  let lastX = 0
  let userAz = 0

  const disposePart = () => {
    if (!part) return
    liftGroup.remove(part.root)
    part.root.traverse((o) => {
      const m = o as THREE.Mesh
      if (m.geometry) m.geometry.dispose()
    })
    part = null
  }

  const rebuild = () => {
    disposePart()
    const th = THICKNESS[cfg.gauge] ?? 0.12
    part = cfg.process === 3 ? buildPlatePart(th) : buildBarPart(cfg.process, th)
    part.root.traverse((o) => {
      o.castShadow = true
      o.receiveShadow = true
    })
    liftGroup.add(part.root)
  }

  const shadowize = () => {
    ;[bed, slab, press, cmm].forEach((g) =>
      g.traverse((o) => {
        o.castShadow = true
        o.receiveShadow = true
      }),
    )
  }
  shadowize()
  rebuild()

  const resize = () => {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const k = camera.aspect < 1.25 ? 1.2 / Math.max(camera.aspect, 0.6) : 1
    camera.position.copy(camDir).multiplyScalar(k)
    camera.lookAt(target)
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
  })
  io.observe(container)

  const dom = renderer.domElement
  const down = (e: PointerEvent) => {
    dragging = true
    lastX = e.clientX
    dom.setPointerCapture?.(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!dragging) return
    userAz = Math.max(-1.1, Math.min(1.1, userAz + (e.clientX - lastX) * 0.008))
    lastX = e.clientX
  }
  const up = () => {
    dragging = false
  }
  dom.addEventListener('pointerdown', down)
  dom.addEventListener('pointermove', move)
  dom.addEventListener('pointerup', up)
  dom.addEventListener('pointerleave', up)

  const clock = new THREE.Clock()
  let raf = 0
  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!visible) {
      clock.getDelta()
      return
    }
    const dt = Math.min(clock.getDelta(), 0.05)
    const now = clock.elapsedTime
    if (playing) {
      t = Math.min(1, t + dt / STAGE_SECONDS)
      if (t >= 1 && !advancing) {
        advancing = true
        onAdvance()
      }
    }

    az += (userAz + Math.sin(now * 0.25) * 0.12 - az) * 0.08
    world.rotation.y = az

    const inMeasure = stage === 3
    press.visible = !inMeasure
    cmm.visible = inMeasure
    slab.visible = inMeasure
    liftGroup.position.y = BED_TOP + (inMeasure ? 0.1 : 0)

    const pulse = stage === 0 ? Math.abs(Math.sin(t * Math.PI * 3)) : stage === 1 ? Math.sin(t * Math.PI) : 0
    ram.position.y = 1.75 - pulse * 1.35
    ram.position.x = stage === 1 ? 0.2 : 0

    if (inMeasure) {
      cmm.position.x = -0.5 + (0.5 + 0.5 * Math.sin(t * 6 + now * 0.3)) * 1.2
      carriage.position.z = Math.sin(t * 9) * 0.55
    }

    part?.update(stage, t)
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(tick)

  return {
    setConfig(c) {
      cfg = c
      rebuild()
    },
    setStage(s, p) {
      stage = s
      t = p ? 0 : 1
      advancing = false
    },
    setPlaying(p) {
      playing = p
    },
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      dom.removeEventListener('pointerdown', down)
      dom.removeEventListener('pointermove', move)
      dom.removeEventListener('pointerup', up)
      dom.removeEventListener('pointerleave', up)
      disposePart()
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.geometry) m.geometry.dispose()
        const mm = m.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mm)) mm.forEach((x) => x.dispose())
        else mm?.dispose()
      })
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      dom.remove()
    },
  }
}
