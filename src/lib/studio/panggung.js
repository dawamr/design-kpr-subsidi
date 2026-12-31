import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* Panggung 3D bersama. `world` memakai koordinat lahan: x dari kiri, z dari jalan ke belakang.
   Mengembalikan null bila WebGL tidak tersedia. */
export function buatPanggung(stage, { lot, target, posisi, jarak }) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
  catch { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  stage.insertBefore(renderer.domElement, stage.firstChild);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcfe6ee);
  scene.fog = new THREE.Fog(0xcfe6ee, 34, 72);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 140);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8aa37c, 0.95));
  const sun = new THREE.DirectionalLight(0xfff2dd, 2.1);
  sun.position.set(14, 18, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sb = Math.max(...lot) * 0.85 + 6;
  Object.assign(sun.shadow.camera, { left: -sb, right: sb, top: sb, bottom: -sb, far: 60 });
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdceeff, 0.5);
  fill.position.set(-12, 9, -8);
  scene.add(fill);

  const world = new THREE.Group();
  world.scale.z = -1;
  world.position.set(-lot[0] / 2, 0, lot[1] / 2);
  scene.add(world);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.495;
  [controls.minDistance, controls.maxDistance] = jarak;
  camera.position.set(...posisi);
  controls.target.set(...target);

  let anim = null, raf = 0, alive = true, last = performance.now();
  function keView(p, t) {
    const toP = new THREE.Vector3(...p), toT = new THREE.Vector3(...t);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      camera.position.copy(toP);
      controls.target.copy(toT);
      return;
    }
    anim = { t: 0, fromP: camera.position.clone(), fromT: controls.target.clone(), toP, toT };
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.75 ? 58 : camera.aspect < 1.1 ? 50 : 42;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = window.ResizeObserver ? new ResizeObserver(resize) : null;
  ro?.observe(stage);
  window.addEventListener("resize", resize);
  (function loop(now = performance.now()) {
    if (!alive) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (anim) {
      anim.t += dt / 0.85;
      const k = anim.t >= 1 ? 1 : 1 - Math.pow(1 - anim.t, 3);
      camera.position.lerpVectors(anim.fromP, anim.toP, k);
      controls.target.lerpVectors(anim.fromT, anim.toT, k);
      if (anim.t >= 1) anim = null;
    }
    controls.update();
    renderer.render(scene, camera);
  })();

  return {
    scene, world, keView,
    bongkar() {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ro?.disconnect();
      controls.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
