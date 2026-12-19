import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { MotionValue } from 'motion/react';

/**
 * Animated 3D atom behind the homepage hero.
 *  - glowing nucleus, three tilted orbits, electrons with fading trails
 *  - floating physics symbols (E=mc², ∫, π ...) and coloured dust, with depth fog
 *  - reacts to the mouse (parallax) and to scrolling (`progress` goes 0 → 1 as the hero scrolls away)
 *  - lazy-loaded, pauses off-screen / in a hidden tab, still frame for "reduced motion",
 *    and does nothing (CSS gradient stays visible) when WebGL is unavailable.
 */
const NUCLEUS = 0xffc42e;
const TEAL = 0x36d1c4;
const VIOLET = 0x8b7cff;
const CHALK = 0xf7f5ff;
const INK = 0x15123a;
const TRAIL = 26;

function glowTexture(hex: number) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const col = '#' + hex.toString(16).padStart(6, '0');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, col + 'ff');
  grad.addColorStop(0.35, col + '55');
  grad.addColorStop(1, col + '00');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function symbolTexture(text: string) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.font = "italic 600 64px Georgia, 'Times New Roman', serif";
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#f7f5ff';
  g.fillText(text, 128, 64);
  return new THREE.CanvasTexture(c);
}

export default function HeroScene({ progress }: { progress?: MotionValue<number> }) {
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
    scene.fog = new THREE.Fog(INK, 11, 30); // far dust fades into the background colour
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const key = new THREE.PointLight(0xffffff, 60, 40);
    key.position.set(-4, 5, 8);
    scene.add(key);

    const atom = new THREE.Group();
    scene.add(atom);
    const textures: THREE.Texture[] = [];

    // Nucleus + glow + wireframe shell
    atom.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 48, 48),
        new THREE.MeshStandardMaterial({ color: NUCLEUS, emissive: 0xff8a00, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.1 })
      )
    );
    const glowTex = glowTexture(NUCLEUS);
    textures.push(glowTex);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    glow.scale.setScalar(4.2);
    atom.add(glow);
    const shell = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.95, 1)),
      new THREE.LineBasicMaterial({ color: NUCLEUS, transparent: true, opacity: 0.55 })
    );
    atom.add(shell);

    // Orbits, electrons and fading trails
    type Electron = { mesh: THREE.Mesh; trail: THREE.Line; hist: THREE.Vector3[]; a: number; b: number; speed: number; phase: number; col: THREE.Color };
    const electrons: Electron[] = [];
    const addOrbit = (a: number, b: number, rot: [number, number, number], color: number, count: number, speed: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < 160; i++) {
        const t = (i / 160) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(t) * a, Math.sin(t) * b, 0));
      }
      const g = new THREE.Group();
      g.rotation.set(...rot);
      g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.38 })));
      const col = new THREE.Color(color);
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), new THREE.MeshBasicMaterial({ color }));
        const tg = new THREE.BufferGeometry();
        tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TRAIL * 3), 3));
        const colors = new Float32Array(TRAIL * 3);
        for (let k = 0; k < TRAIL; k++) {
          const f = Math.pow(1 - k / TRAIL, 2);
          colors.set([col.r * f, col.g * f, col.b * f], k * 3);
        }
        tg.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const trail = new THREE.Line(tg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        trail.frustumCulled = false;
        g.add(mesh, trail);
        electrons.push({ mesh, trail, hist: [], a, b, speed, phase: (i / count) * Math.PI * 2 + Math.random(), col });
      }
      atom.add(g);
    };
    addOrbit(4.2, 1.7, [1.05, 0.2, 0], TEAL, 2, 0.9);
    addOrbit(4.2, 1.7, [-1.05, 0.3, 0.95], VIOLET, 2, 0.7);
    addOrbit(3.0, 1.2, [0.2, 1.1, -0.6], CHALK, 1, 1.15);

    // Coloured dust in two depth layers
    const palette = [CHALK, CHALK, TEAL, VIOLET, NUCLEUS].map((h) => new THREE.Color(h));
    const makeDust = (count: number, rMin: number, rMax: number, size: number) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = rMin + Math.random() * (rMax - rMin);
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
        const c = palette[Math.floor(Math.random() * palette.length)];
        col.set([c.r, c.g, c.b], i * 3);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      return new THREE.Points(geo, new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity: 0.7, sizeAttenuation: true, depthWrite: false }));
    };
    const dustNear = makeDust(small ? 90 : 200, 4.5, 9, 0.05);
    const dustFar = makeDust(small ? 120 : 260, 9, 15, 0.075);
    scene.add(dustNear, dustFar);

    // Floating physics symbols
    const symbols = new THREE.Group();
    scene.add(symbols);
    ['E = mc²', '∫', 'π', 'Σ', 'ΔS', 'ħ', 'λ', '∂', '√x'].slice(0, small ? 5 : 9).forEach((s, i, arr) => {
      const tex = symbolTexture(s);
      textures.push(tex);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.2 + Math.random() * 0.2, depthWrite: false }));
      const ang = (i / arr.length) * Math.PI * 2 + Math.random() * 0.5;
      const r = 6 + Math.random() * 3.5;
      sp.position.set(Math.cos(ang) * r, (Math.random() - 0.5) * 6, Math.sin(ang) * r * 0.6 - 2);
      sp.scale.set(1.8, 0.9, 1);
      symbols.add(sp);
    });

    // Layout: atom sits to the right on wide screens, top-right and smaller on phones
    let baseX = 3.6;
    let baseY = 0;
    let baseS = 1;
    const layout = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (w / h > 1.15) {
        baseX = 3.6; baseY = 0; baseS = 1;
      } else {
        baseX = 1.4; baseY = 3.1; baseS = 0.62;
      }
      atom.position.set(baseX, baseY, baseX > 2 ? 0 : -2);
      atom.scale.setScalar(baseS);
      renderer.render(scene, camera);
    };

    // Pointer parallax
    let tx = 0, ty = 0, px = 0, py = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduceMotion) window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0, last = 0, time = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      const p = progress ? Math.min(Math.max(progress.get(), 0), 1) : 0; // scroll: 0 at top → 1 when hero has left

      px += (tx - px) * 0.04;
      py += (ty - py) * 0.04;

      // scroll-linked: atom drifts up, shrinks, spins faster; camera pulls back
      atom.position.y = baseY + p * 2.4;
      atom.scale.setScalar(baseS * (1 - p * 0.3));
      camera.position.z = 10 + p * 3;
      atom.rotation.y += dt * (0.18 + p * 1.1);
      atom.rotation.x = 0.35 + py * 0.2 + p * 0.5;
      atom.rotation.z = px * 0.12;

      shell.rotation.y -= dt * 0.4;
      glow.scale.setScalar(4.2 + Math.sin(time * 1.6) * 0.25);
      (glow.material as THREE.SpriteMaterial).opacity = 0.62 + Math.sin(time * 1.6) * 0.12 - p * 0.3;

      dustNear.rotation.y += dt * 0.025;
      dustFar.rotation.y -= dt * 0.012;
      dustNear.position.set(px * -0.5, py * 0.35, 0);
      dustFar.position.set(px * -1.2, py * 0.8, 0);
      symbols.rotation.y += dt * 0.03;
      symbols.position.set(px * -0.8, py * 0.5 + p * 1.5, 0);

      for (const e of electrons) {
        e.phase += dt * e.speed;
        const pos = new THREE.Vector3(Math.cos(e.phase) * e.a, Math.sin(e.phase) * e.b, 0);
        e.mesh.position.copy(pos);
        e.hist.unshift(pos);
        if (e.hist.length > TRAIL) e.hist.pop();
        const arr = (e.trail.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
        for (let k = 0; k < TRAIL; k++) {
          const v = e.hist[Math.min(k, e.hist.length - 1)];
          arr[k * 3] = v.x; arr[k * 3 + 1] = v.y; arr[k * 3 + 2] = v.z;
        }
        e.trail.geometry.getAttribute('position').needsUpdate = true;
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
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
}
