// 3D honey bee rendered from public/models/bee.glb (user's GLB, optimized with gltf-transform).
// three.js is lazy-loaded so it never blocks first paint. The model has no wing animation,
// so wing flap is done in a vertex shader (step 10.2): wing vertices (selected by position,
// see scripts/beeverts.mjs + DECISIONS) are rotated around a hinge near the thorax.
// Heading (yaw) comes from the Hero orbit loop via the `heading` ref (step 10.3).
import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../utils/anim'
import { Bee } from './Decor'

export default function BeeCanvas({ className = '', heading, alwaysFly = false }) {
  const host = useRef(null)
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let disposed = false
    let cleanup = () => {}
    ;(async () => {
      try {
        // perf(9.1): wait for window load + an idle slot so the 3D bee never competes
        // with first paint, fonts or hero images.
        if (document.readyState !== 'complete') await new Promise((r) => window.addEventListener('load', r, { once: true }))
        await new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 1500 }) : setTimeout(r, 300)))
        if (disposed) return
        const THREE = await import('three')
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
        const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js')
        if (disposed || !host.current) return
        const el = host.current
        const renderer = new THREE.WebGLRenderer({ antialias: window.devicePixelRatio < 2, alpha: true, powerPreference: 'high-performance' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        el.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100)
        camera.position.set(0, 0.2, 4.2)
        scene.add(new THREE.HemisphereLight(0xfff4d6, 0x8a5a14, 1.6))
        const sun = new THREE.DirectionalLight(0xffe7b0, 2.6); sun.position.set(3, 4, 5); scene.add(sun)
        const rim = new THREE.DirectionalLight(0xffc04d, 1.4); rim.position.set(-4, 1, -3); scene.add(rim)

        const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder)
        const gltf = await loader.loadAsync('/models/bee.glb')
        if (disposed) { renderer.dispose(); return }
        const model = gltf.scene
        // Normalise size + centre.
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3()); const centre = box.getCenter(new THREE.Vector3())
        const s = 1.3 / Math.max(size.x, size.y, size.z)
        model.scale.setScalar(s); model.position.sub(centre.multiplyScalar(s))
        // Wing flap shader. Positions are KHR_mesh_quantization int16-normalised (-1..1),
        // head = +Z, back = +Y. Wings: z in (-0.95, 0.1) and (y>0.3 & |x|>0.22 or y>0.5).
        const flap = { value: 0 }
        model.traverse((o) => {
          if (!o.isMesh) return
          o.frustumCulled = false
          ;[].concat(o.material).forEach((m) => {
            m.onBeforeCompile = (sh) => {
              sh.uniforms.uFlap = flap
              sh.vertexShader = 'uniform float uFlap;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
                vec3 transformed = vec3(position);
                float wSide = position.x < 0.0 ? -1.0 : 1.0;
                bool isWing = position.z < 0.1 && position.z > -0.95 &&
                  ((position.y > 0.3 && abs(position.x) > 0.22) || position.y > 0.5);
                if (isWing) {
                  vec2 hinge = vec2(0.2 * wSide, 0.3);
                  vec2 d = transformed.xy - hinge;
                  float a = -uFlap * wSide;
                  transformed.xy = hinge + vec2(d.x * cos(a) - d.y * sin(a), d.x * sin(a) + d.y * cos(a));
                }`)
            }
            m.needsUpdate = true
          })
        })
        const pivot = new THREE.Group(); pivot.add(model); scene.add(pivot)
        pivot.rotation.set(0.25, -0.6, 0)
        setLoaded(true)

        const resize = () => {
          const w = el.clientWidth || 1, h = el.clientHeight || 1
          renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix()
        }
        resize()
        const ro = new ResizeObserver(resize); ro.observe(el)

        const mouse = { x: 0, y: 0 }
        let fast = false
        const onMove = (e) => { mouse.x = e.clientX / window.innerWidth - 0.5; mouse.y = e.clientY / window.innerHeight - 0.5 }
        const onEnter = () => (fast = true), onLeave = () => (fast = false)
        window.addEventListener('pointermove', onMove)
        el.addEventListener('pointerenter', onEnter); el.addEventListener('pointerleave', onLeave)

        // Only render while visible (saves battery / keeps 60fps elsewhere).
        let visible = true
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(el)
        const still = alwaysFly ? false : reducedMotion()
        const t0 = performance.now()
        let raf
        const tick = () => {
          raf = requestAnimationFrame(tick)
          if (!visible) return
          const t = (performance.now() - t0) / 1000
          const buzz = still ? 0 : (fast ? 0.018 : 0.007)
          // Wings: fast flap (faster on hover); amplitude ~0.55 rad up/down.
          flap.value = still ? 0 : Math.sin(t * (fast ? 62 : 46)) * 0.7 - 0.1
          const yaw = heading?.current?.yaw ?? -0.6
          pivot.position.y = still ? 0 : Math.sin(t * 1.6) * 0.12 + Math.sin(t * 70) * buzz
          pivot.position.x = still ? 0 : Math.cos(t * 0.9) * 0.06
          pivot.rotation.y += ((yaw + mouse.x * 0.3) - pivot.rotation.y) * 0.08
          pivot.rotation.x += ((0.25 + mouse.y * 0.4) - pivot.rotation.x) * 0.05
          pivot.rotation.z = still ? 0 : Math.sin(t * 1.3) * 0.06
          renderer.render(scene, camera)
        }
        tick()
        cleanup = () => {
          cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
          window.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerenter', onEnter); el.removeEventListener('pointerleave', onLeave)
          scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => { Object.values(m).forEach((v) => v?.isTexture && v.dispose()); m.dispose() }) })
          renderer.dispose(); renderer.domElement.remove()
        }
      } catch (err) {
        console.warn('3D bee unavailable, using SVG fallback', err)
        if (!disposed) setFailed(true)
      }
    })()
    return () => { disposed = true; cleanup() }
  }, [])

  return (
    <div ref={host} className={className} role="img" aria-label="A realistic 3D honey bee hovering">
      {(failed || !loaded) && <Bee className="hover-bee" style={{ width: '60%', margin: '20% auto', display: 'block', opacity: failed ? 1 : 0.0 }} />}
    </div>
  )
}
