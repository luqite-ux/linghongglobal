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
const THICKNESS = [0.06, 0.1, 0.15, 0.2]
const BOLSTER_H = 0.24
const LOWER_DIE_H = 0.24
const DIE_TOP = BOLSTER_H + LOWER_DIE_H // 0.48
const WORK_Y = DIE_TOP + 0.006 // 0.486

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)

const mat = (color: number, metalness: number, roughness: number) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness })

function plateGeometry(len: number, wid: number, th: number, holes: { x: number; y: number; r: number }[]) {
  const shape = new THREE.Shape()
  const r = Math.min(0.05, wid * 0.12)
  shape.moveTo(r, -wid / 2)
  shape.lineTo(len - r, -wid / 2)
  shape.quadraticCurveTo(len, -wid / 2, len, -wid / 2 + r)
  shape.lineTo(len, wid / 2 - r)
  shape.quadraticCurveTo(len, wid / 2, len - r, wid / 2)
  shape.lineTo(r, wid / 2)
  shape.quadraticCurveTo(0, wid / 2, 0, wid / 2 - r)
  shape.lineTo(0, -wid / 2 + r)
  shape.quadraticCurveTo(0, -wid / 2, r, -wid / 2)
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

type Part = {
  root: THREE.Group
  update: (stage: number, t: number) => {
    bendProgress: number
    riseY: number
    rightPadCenterX: number
    surfaceYAt: (worldX: number) => number
  }
}

const L1 = 1.15
const L2 = 0.72
const L3 = 1.05
const BAR_W = 0.72
const MAX_BEND = Math.PI / 4 // 45 deg crisp EV Z-offset

function buildBarPart(processIdx: number, th: number): Part {
  const copper = mat(0xc87436, 0.86, 0.25)
  const tinPad = mat(0xe2e8f0, 0.9, 0.18)
  const root = new THREE.Group()

  const A = new THREE.Group()
  const meshA = new THREE.Mesh(plateGeometry(L1, BAR_W, th, [{ x: 0.3, y: 0, r: 0.125 }]), copper)
  A.add(meshA)
  // Exposed tin-plated contact pad on left terminal
  const padA = new THREE.Mesh(plateGeometry(0.52, BAR_W - 0.04, 0.008, [{ x: 0.28, y: 0, r: 0.128 }]), tinPad)
  padA.position.set(0.02, th, 0)
  A.add(padA)

  // Bend knuckle 1 at hinge B
  const knuckleGeo = new THREE.CylinderGeometry(th / 2, th / 2, BAR_W, 20)
  knuckleGeo.rotateX(Math.PI / 2)
  const k1 = new THREE.Mesh(knuckleGeo, copper)
  k1.position.set(L1, th / 2, 0)
  A.add(k1)

  const B = new THREE.Group()
  B.position.set(L1, 0, 0)
  const meshB = new THREE.Mesh(plateGeometry(L2, BAR_W, th, []), copper)
  B.add(meshB)

  const k2 = new THREE.Mesh(knuckleGeo.clone(), copper)
  k2.position.set(L2, th / 2, 0)
  B.add(k2)

  const C = new THREE.Group()
  C.position.set(L2, 0, 0)
  const meshC = new THREE.Mesh(plateGeometry(L3, BAR_W, th, [{ x: L3 - 0.3, y: 0, r: 0.125 }]), copper)
  C.add(meshC)
  // Exposed tin-plated contact pad on right terminal
  const padC = new THREE.Mesh(plateGeometry(0.52, BAR_W - 0.04, 0.008, [{ x: 0.24, y: 0, r: 0.128 }]), tinPad)
  padC.position.set(L3 - 0.54, th, 0)
  C.add(padC)

  B.add(C)
  A.add(B)
  root.add(A)

  const jackets: THREE.Object3D[] = []
  let jacketExtraY = 0

  if (processIdx === 0 || processIdx === 1) {
    const vulc = processIdx === 0
    const jt = vulc ? 0.055 : 0.032
    jacketExtraY = jt
    const rad = vulc ? 0.045 : 0.022
    const jm = mat(vulc ? 0xf26419 : 0xe04818, 0.06, vulc ? 0.34 : 0.16)

    // Left insulated section on A (leaves 0..0.56 exposed)
    const aStart = 0.58
    const aLen = L1 - aStart + jt * 0.4
    const jA = new THREE.Mesh(new RoundedBoxGeometry(aLen, th + jt * 2, BAR_W + jt * 2, 4, rad), jm)
    jA.position.set(aStart + aLen / 2, th / 2, 0)
    A.add(jA)

    // Rounded sleeve over bend knuckle 1
    const jkGeo = new THREE.CylinderGeometry(th / 2 + jt, th / 2 + jt, BAR_W + jt * 2, 20)
    jkGeo.rotateX(Math.PI / 2)
    const jk1 = new THREE.Mesh(jkGeo, jm)
    jk1.position.set(L1, th / 2, 0)
    A.add(jk1)

    // Riser insulation on B
    const jB = new THREE.Mesh(new RoundedBoxGeometry(L2 + jt * 0.4, th + jt * 2, BAR_W + jt * 2, 4, rad), jm)
    jB.position.set(L2 / 2, th / 2, 0)
    B.add(jB)

    // Rounded sleeve over bend knuckle 2
    const jk2 = new THREE.Mesh(jkGeo.clone(), jm)
    jk2.position.set(L2, th / 2, 0)
    B.add(jk2)

    // Right insulated collar on C (leaves outer 0.56 exposed)
    const cLen = 0.44
    const jC = new THREE.Mesh(new RoundedBoxGeometry(cLen, th + jt * 2, BAR_W + jt * 2, 4, rad), jm)
    jC.position.set(cLen / 2, th / 2, 0)
    C.add(jC)

    jackets.push(jA, jk1, jB, jk2, jC)
  } else {
    // Process 2: Insert-Molded BDU/CCS PA66+GF structural carrier + brass clinch inserts
    jacketExtraY = 0.08
    const pa66 = mat(0x222731, 0.12, 0.52)
    const brass = mat(0xd4a34a, 0.88, 0.24)
    const hLen = 0.54
    const housing = new THREE.Mesh(new RoundedBoxGeometry(hLen, th + 0.16, BAR_W + 0.36, 4, 0.04), pa66)
    housing.position.set(0.58 + hLen / 2, th / 2, 0)
    A.add(housing)
    jackets.push(housing)

    const nutGeo = new THREE.CylinderGeometry(0.08, 0.08, th + 0.19, 24)
    ;[
      [0.85, BAR_W / 2 + 0.1],
      [0.85, -(BAR_W / 2 + 0.1)],
    ].forEach(([nx, nz]) => {
      const nut = new THREE.Mesh(nutGeo, brass)
      nut.position.set(nx, th / 2, nz)
      A.add(nut)
      jackets.push(nut)
    })

    // Insulated riser sleeve
    const jB = new THREE.Mesh(new RoundedBoxGeometry(L2 + 0.04, th + 0.08, BAR_W + 0.08, 4, 0.03), pa66)
    jB.position.set(L2 / 2, th / 2, 0)
    B.add(jB)
    jackets.push(jB)
  }

  return {
    root,
    update(stage, t) {
      const p = stage === 0 ? 0 : stage === 1 ? ease(t) : 1
      const angle = p * MAX_BEND
      B.rotation.z = angle
      C.rotation.z = -angle

      const horizLen = L1 + L2 * Math.cos(angle) + L3
      const x0 = -horizLen / 2
      root.position.x = x0

      const riseY = L2 * Math.sin(angle)
      const rightPadStart = x0 + L1 + L2 * Math.cos(angle)
      const rightPadCenterX = rightPadStart + L3 * 0.5

      const j = stage < 2 ? 0 : stage === 2 ? ease(clamp01((t - 0.22) * 2.2)) : 1
      jackets.forEach((m) => {
        m.visible = j > 0.01
        m.scale.setScalar(Math.max(j, 0.001))
      })

      const surfaceYAt = (worldX: number) => {
        const localX = worldX - x0
        const extra = j > 0.05 ? jacketExtraY : 0
        if (localX <= L1) return WORK_Y + th + extra
        const riserSpan = Math.max(L2 * Math.cos(angle), 0.001)
        if (localX < L1 + riserSpan) {
          const frac = (localX - L1) / riserSpan
          return WORK_Y + th + riseY * frac + extra
        }
        return WORK_Y + th + riseY + extra
      }

      return { bendProgress: p, riseY, rightPadCenterX, surfaceYAt }
    },
  }
}

function buildPlatePart(th: number): Part {
  const steel = mat(0xb8c1cc, 0.78, 0.3)
  const copper = mat(0xc87436, 0.86, 0.26)
  const root = new THREE.Group()
  const len = 2.55
  const wid = 1.48

  root.add(
    new THREE.Mesh(
      plateGeometry(len, wid, th, [
        { x: len / 2, y: 0, r: 0.24 },
        { x: 0.32, y: 0.44, r: 0.09 },
        { x: len - 0.32, y: -0.44, r: 0.09 },
      ]),
      steel,
    ),
  )

  const ribs = new THREE.Group()
  ;[0.58, 0.92, len - 0.92, len - 0.58].forEach((rx) => {
    const g = new RoundedBoxGeometry(0.09, 0.09, 1.12, 2, 0.02)
    g.translate(0, 0.045, 0)
    const m = new THREE.Mesh(g, steel)
    m.position.set(rx, th, 0)
    ribs.add(m)
  })
  root.add(ribs)

  const studs: THREE.Object3D[] = []
  ;[
    [0.24, 0.56],
    [0.24, -0.56],
    [len - 0.24, 0.56],
    [len - 0.24, -0.56],
  ].forEach(([sx, sz]) => {
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.22, 24), copper)
    n.position.set(sx, th + 0.11, sz)
    root.add(n)
    studs.push(n)
  })
  root.position.x = -len / 2

  return {
    root,
    update(stage, t) {
      const p = stage === 0 ? 0.001 : stage === 1 ? Math.max(0.001, ease(t)) : 1
      ribs.scale.y = p
      const j = stage < 2 ? 0 : stage === 2 ? ease(clamp01((t - 0.2) * 2.0)) : 1
      studs.forEach((n) => {
        n.visible = j > 0.01
        n.scale.setScalar(Math.max(j, 0.001))
      })
      const topH = WORK_Y + th + 0.09 * p + 0.22 * j
      return {
        bendProgress: 0,
        riseY: 0,
        rightPadCenterX: 0.65,
        surfaceYAt: () => topH,
      }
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
  renderer.toneMappingExposure = 1.06
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.touchAction = 'pan-y'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.8

  const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 100)
  const camDir = new THREE.Vector3(6.8, 4.9, 8.1)
  const target = new THREE.Vector3(0, 1.15, 0)

  const hemi = new THREE.HemisphereLight(0xffffff, 0xe8edf5, 0.65)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight(0xffffff, 2.0)
  sun.position.set(5.5, 9.5, 4.5)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.left = -6
  sun.shadow.camera.right = 6
  sun.shadow.camera.top = 6
  sun.shadow.camera.bottom = -6
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 28
  sun.shadow.radius = 4
  sun.shadow.bias = -0.0004
  scene.add(sun)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.ShadowMaterial({ opacity: 0.11 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const world = new THREE.Group()
  scene.add(world)

  // Shared precision bolster base
  const bolsterMat = mat(0x28303d, 0.55, 0.4)
  const dieSteelMat = mat(0xdbe2ec, 0.65, 0.28)
  const chromeMat = mat(0xe5ebf2, 0.9, 0.16)
  const bronzeMat = mat(0xb87333, 0.82, 0.26)
  const crownMat = mat(0xf1f4f8, 0.18, 0.42)
  const cobaltMat = mat(0x2563eb, 0.25, 0.35)
  const toolDarkMat = mat(0x334155, 0.6, 0.35)

  const bolster = new THREE.Mesh(new RoundedBoxGeometry(5.6, BOLSTER_H, 2.7, 3, 0.04), bolsterMat)
  bolster.position.y = BOLSTER_H / 2
  world.add(bolster)

  const frontAccent = new THREE.Mesh(new RoundedBoxGeometry(5.1, 0.045, 0.05, 2, 0.01), cobaltMat)
  frontAccent.position.set(0, BOLSTER_H / 2, 1.355)
  world.add(frontAccent)

  const lowerDie = new THREE.Mesh(new RoundedBoxGeometry(4.2, LOWER_DIE_H, 1.95, 3, 0.03), dieSteelMat)
  lowerDie.position.y = BOLSTER_H + LOWER_DIE_H / 2
  world.add(lowerDie)

  const dieNest = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.012, 1.3), toolDarkMat)
  dieNest.position.y = DIE_TOP - 0.004
  world.add(dieNest)

  // Precision 4-pillar die-set press frame (Stages 0, 1, 2)
  const press = new THREE.Group()
  const PILLAR_H = 2.95
  const pillarCoords = [
    [-2.45, -1.05],
    [2.45, -1.05],
    [-2.45, 1.05],
    [2.45, 1.05],
  ]
  pillarCoords.forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, PILLAR_H, 24), chromeMat)
    pillar.position.set(px, BOLSTER_H + PILLAR_H / 2, pz)
    press.add(pillar)
    const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.12, 24), toolDarkMat)
    baseCollar.position.set(px, BOLSTER_H + 0.06, pz)
    press.add(baseCollar)
  })

  const crown = new THREE.Mesh(new RoundedBoxGeometry(5.55, 0.38, 2.55, 4, 0.05), crownMat)
  crown.position.set(0, BOLSTER_H + PILLAR_H + 0.19, 0)
  press.add(crown)

  const crownStrip = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.055, 0.04, 2, 0.01), cobaltMat)
  crownStrip.position.set(0, BOLSTER_H + PILLAR_H + 0.19, 1.28)
  press.add(crownStrip)

  // Fixed upper hydraulic cylinder barrel flush beneath crown (never pokes through roof!)
  const CROWN_BOTTOM = BOLSTER_H + PILLAR_H // 3.19
  const cylBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.56, 28), toolDarkMat)
  cylBarrel.position.set(0, CROWN_BOTTOM - 0.28, 0)
  press.add(cylBarrel)

  // Dynamic telescoping chrome piston rod linking upper barrel cleanly to ram top
  const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 24), chromeMat)
  press.add(pistonRod)

  // Guided Upper Punch Slide (H-bridge profile keeps copper strip clearly visible in Stage 01!)
  const ram = new THREE.Group()
  const centerBridge = new THREE.Mesh(new RoundedBoxGeometry(5.15, 0.2, 1.0, 3, 0.03), dieSteelMat)
  centerBridge.position.y = 0.1
  ram.add(centerBridge)

  ;[-2.45, 2.45].forEach((sx) => {
    const sideArm = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.2, 2.38, 3, 0.03), dieSteelMat)
    sideArm.position.set(sx, 0.1, 0)
    ram.add(sideArm)
  })

  pillarCoords.forEach(([px, pz]) => {
    const bushing = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.34, 24), bronzeMat)
    bushing.position.set(px, 0.1, pz)
    ram.add(bushing)
  })

  const rodCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.14, 24), toolDarkMat)
  rodCollar.position.y = 0.26
  ram.add(rodCollar)

  // Two precision piercing punch pins strictly beneath the shoe (depth 0.22 -> tip at local y = -0.22)
  const punchHolder = new THREE.Mesh(new RoundedBoxGeometry(2.75, 0.08, 0.85, 2, 0.02), toolDarkMat)
  punchHolder.position.y = -0.04
  ram.add(punchHolder)

  const punchPins = new THREE.Group()
  ;[-1.16, 1.16].forEach((px) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 20), chromeMat)
    pin.position.set(px, -0.13, 0)
    punchPins.add(pin)
  })
  ram.add(punchPins)
  press.add(ram)

  // Stage 1: CNC Forming Support Anvil (strictly underneath lifted right pad C — never intersects copper!)
  const formSupport = new THREE.Mesh(new RoundedBoxGeometry(0.82, 0.01, 0.92, 2, 0.01), toolDarkMat)
  formSupport.visible = false
  press.add(formSupport)

  // Stage 2: Precision Split Insulation Mold Jaws (glide strictly outside Z width)
  const moldMat = mat(0x64748b, 0.52, 0.36)
  const moldLeft = new THREE.Mesh(new RoundedBoxGeometry(1.45, 0.36, 0.28, 3, 0.03), moldMat)
  const moldRight = new THREE.Mesh(new RoundedBoxGeometry(1.45, 0.36, 0.28, 3, 0.03), moldMat)
  moldLeft.visible = false
  moldRight.visible = false
  press.add(moldLeft, moldRight)

  world.add(press)

  // Stage 3: Hexagon CMM Bridge (dynamically tracks surfaceY + 0.16 clearance — zero clipping!)
  const cmm = new THREE.Group()
  const cmmWhite = mat(0xf4f6fa, 0.12, 0.36)
  const cmmBeamMat = mat(0x1e293b, 0.38, 0.42)
  ;[-1.18, 1.18].forEach((cz) => {
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.28, 2.35, 0.28, 3, 0.03), cmmWhite)
    leg.position.set(0, BOLSTER_H + 1.175, cz)
    cmm.add(leg)
  })
  const beam = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.34, 2.75, 3, 0.04), cmmBeamMat)
  beam.position.set(0, BOLSTER_H + 2.45, 0)
  cmm.add(beam)

  const carriage = new THREE.Group()
  const headBox = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.32, 0.26, 2, 0.02), cobaltMat)
  carriage.add(headBox)

  // Dynamic quill + ruby tip group whose local y shifts so tip always stays >= surfaceY + 0.16
  const probeAssembly = new THREE.Group()
  const quill = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.35, 20), chromeMat)
  quill.position.y = 0.675
  const ruby = new THREE.Mesh(
    new THREE.SphereGeometry(0.065, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0xe11d48, emissiveIntensity: 0.65, roughness: 0.2 }),
  )
  ruby.position.y = 0
  const laserRay = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.16, 12),
    new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.72 }),
  )
  laserRay.position.y = -0.08
  probeAssembly.add(quill, ruby, laserRay)
  carriage.add(probeAssembly)
  carriage.position.set(0, BOLSTER_H + 2.45, 0)
  cmm.add(carriage)
  world.add(cmm)

  const liftGroup = new THREE.Group()
  liftGroup.position.y = WORK_Y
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
    const th = THICKNESS[cfg.gauge] ?? 0.1
    part = cfg.process === 3 ? buildPlatePart(th) : buildBarPart(cfg.process, th)
    part.root.traverse((o) => {
      o.castShadow = true
      o.receiveShadow = true
    })
    liftGroup.add(part.root)
  }

  ;[bolster, lowerDie, press, cmm].forEach((g) =>
    g.traverse((o) => {
      o.castShadow = true
      o.receiveShadow = true
    }),
  )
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

    az += (userAz + Math.sin(now * 0.25) * 0.1 - az) * 0.08
    world.rotation.y = az

    const th = THICKNESS[cfg.gauge] ?? 0.1
    const metrics = part?.update(stage, t) ?? {
      bendProgress: 0,
      riseY: 0,
      rightPadCenterX: 0.7,
      surfaceYAt: () => WORK_Y + th,
    }

    const inMeasure = stage === 3
    press.visible = !inMeasure
    cmm.visible = inMeasure

    // Stage 0: Progressive stamping stroke stops strictly ABOVE WORK_Y + th + 0.02 (punch bottom = ram.y - 0.22)
    // Stage 1 & 2: Upper slide stays parked high at y = 2.38 (> 0.90 clearance above max bent busbar!)
    if (stage === 0) {
      const stroke = Math.pow(Math.sin(t * Math.PI * 2), 2)
      const topY = 2.12
      const bottomSafeY = WORK_Y + th + 0.24 // punch tip at WORK_Y + th + 0.02
      ram.position.y = topY - stroke * (topY - bottomSafeY)
      punchPins.visible = true
    } else {
      ram.position.y = 2.38
      punchPins.visible = false
    }

    // Telescoping chrome piston rod spans cleanly from ram top collar to fixed upper cylinder barrel
    const rodBottom = ram.position.y + 0.24
    const rodTop = CROWN_BOTTOM - 0.18
    const rodLen = Math.max(0.08, rodTop - rodBottom)
    pistonRod.scale.y = rodLen
    pistonRod.position.set(0, rodBottom + rodLen / 2, 0)

    // Stage 1: Forming support block rises smoothly strictly underneath the lifted right pad
    if (stage === 1 && cfg.process !== 3 && metrics.riseY > 0.03) {
      const supportH = Math.max(0.02, metrics.riseY - 0.012)
      formSupport.visible = true
      formSupport.scale.y = supportH / 0.01
      formSupport.position.set(metrics.rightPadCenterX, DIE_TOP + supportH / 2, 0)
    } else {
      formSupport.visible = false
    }

    // Stage 2: Split insulation mold jaws clamp strictly outside Z width (never intersecting busbar)
    if (stage === 2 && cfg.process !== 3) {
      const clampCurve = Math.sin(clamp01(t) * Math.PI)
      const zOpen = 1.25
      const zClosed = BAR_W / 2 + 0.28 // jaw thickness 0.28 -> inner face at BAR_W/2 + 0.14 (outside jacket)
      const zPos = zOpen - clampCurve * (zOpen - zClosed)
      moldLeft.visible = true
      moldRight.visible = true
      moldLeft.position.set(-0.08, WORK_Y + 0.34, zPos)
      moldRight.position.set(-0.08, WORK_Y + 0.34, -zPos)
    } else {
      moldLeft.visible = false
      moldRight.visible = false
    }

    // Stage 3: CMM probe dynamically tracks exact surface height + 0.16 clearance (zero clipping!)
    if (inMeasure) {
      const probeX = -1.05 + (0.5 + 0.5 * Math.sin(t * Math.PI * 2 - Math.PI / 2)) * 2.1
      const probeZ = Math.sin(t * Math.PI * 4) * 0.22
      cmm.position.x = probeX
      carriage.position.z = probeZ
      const surfaceY = metrics.surfaceYAt(probeX)
      const desiredTipWorldY = surfaceY + 0.16
      probeAssembly.position.y = desiredTipWorldY - (BOLSTER_H + 2.45)
    }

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
