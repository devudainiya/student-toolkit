import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Animated 3D atom (nucleus, three orbits, electrons, drifting dust) behind the homepage hero.
 * - Loaded lazily, so it never delays the first paint of the page.
 * - Pauses when scrolled out of view or when the tab is hidden.
 * - Draws a single still frame when the visitor prefers reduced motion.
 * - Does nothing (the CSS background stays) if WebGL is unavailable.
 */
const NUCLEUS = 0xffc42e;
const TEAL = 0x36d1c4;
const VIOLET = 0x8b7cff;
const CHALK = 0xf7f5ff;

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the gradient background is the fallback
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const key = new THREE.PointLight(0xffffff, 60, 40);
    key.position.set(-4, 5, 8);
    scene.add(key);

    const atom = new THREE.Group();
    scene.add(atom);

    // Nucleus: solid core plus a thin wireframe shell
    atom.add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 48, 48), new THREE.MeshStandardMaterial({ color: NUCLEUS, emissive: 0xff8a00, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.1 })));
    const shell = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.95, 1)),
      new THREE.LineBasicMaterial({ color: NUCLEUS, transparent: true, opacity: 0.55 })
    );
    atom.add(shell);

    // Orbits with electrons
    type Electron = { mesh: THREE.Mesh; a: number; b: number; speed: number; phase: number };
    const electrons: Electron[] = [];
    const addOrbit = (a: number, b: number, rot: [number, number, number], color: number, count: number, speed: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < 160; i++) {
        const t = (i / 160) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(t) * a, Math.sin(t) * b, 0));
      }
      const g = new THREE.Group();
      g.rotation.set(...rot);
      g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.5 })));
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), new THREE.MeshBasicMaterial({ color }));
        g.add(mesh);
        electrons.push({ mesh, a, b, speed, phase: (i / count) * Math.PI * 2 + Math.random() });
      }
      atom.add(g);
    };
    addOrbit(4.2, 1.7, [1.05, 0.2, 0], TEAL, 2, 0.9);
    addOrbit(4.2, 1.7, [-1.05, 0.3, 0.95], VIOLET, 2, 0.7);
    addOrbit(3.0, 1.2, [0.2, 1.1, -0.6], CHALK, 1, 1.15);

    // Drifting dust
    const dustCount = small ? 140 : 300;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 5 + Math.random() * 7;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      dustPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: CHALK, size: 0.045, transparent: true, opacity: 0.55, sizeAttenuation: true }));
    scene.add(dust);

    // Layout: atom sits to the right on wide screens, top-right and smaller on phones
    const layout = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (w / h > 1.15) {
        atom.position.set(3.6, 0, 0);
        atom.scale.setScalar(1);
      } else {
        atom.position.set(1.4, 3.1, -2);
        atom.scale.setScalar(0.62);
      }
      renderer.render(scene, camera);
    };

    // Gentle pointer parallax
    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduceMotion) window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let last = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      px += (tx - px) * 0.04;
      py += (ty - py) * 0.04;
      atom.rotation.y += dt * 0.18;
      atom.rotation.x = 0.35 + py * 0.18;
      atom.rotation.z = px * 0.1;
      shell.rotation.y -= dt * 0.4;
      dust.rotation.y += dt * 0.02;
      for (const e of electrons) {
        e.phase += dt * e.speed;
        e.mesh.position.set(Math.cos(e.phase) * e.a, Math.sin(e.phase) * e.b, 0);
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (reduceMotion || raf || !inView || !tabVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
      tabVisible ? start() : stop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      inView ? start() : stop();
    });
    io.observe(host);

    const ro = new ResizeObserver(layout);
    ro.observe(host);
    layout();
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((obj) => {
        const o = obj as THREE.Mesh;
        o.geometry?.dispose?.();
        const m = o.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else m?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
}
