"use client";
import { Suspense, useCallback, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { Variant } from "../lib/products";
import { input, stage } from "../lib/stage";
import { ui, useUi } from "../lib/ui-store";
import { HEIGHT, KeychainModel, PIVOT_Y } from "./KeychainModel";
import { glowTexture } from "./textures";

const { damp, lerp, smoothstep } = THREE.MathUtils;
const fromUi = (e: ThreeEvent<PointerEvent | MouseEvent>) =>
  e.nativeEvent.target instanceof Element && !!e.nativeEvent.target.closest("a, button, [data-ui]");
const turned = new THREE.Quaternion();

type Props = {
  look: Variant; index: number; count: number; tall: boolean; reduced: boolean;
  onOpen: (index: number) => void;
  /** Model sudah berada di GPU, jadi gantungan berikutnya boleh disiapkan. */
  onWarm: (index: number) => void;
};

/** Satu gantungan: yang pertama mengikuti pose utama, lainnya muncul saat menyebar ke orbit. */
export function Charm({ look, index, count, tall, reduced, onOpen, onWarm }: Props) {
  const root = useRef<THREE.Group>(null);
  const swing = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Sprite>(null);
  const interactive = useUi((s) => s.galleryOpen);
  const lead = index === 0;
  // Kunci: apakah gantungan ini sudah pernah diletakkan (frame pertama tanpa peredaman).
  const sim = useRef({ placed: false, angle: 0, speed: 0, hover: 0, orbit: 0, lastX: 0, warm: 0 });
  const ready = useCallback(() => { sim.current.warm = 3; }, []);
  const glow = useMemo(() => glowTexture(), []);

  useFrame((state, rawDelta) => {
    const g = root.current, s = swing.current;
    if (!g || !s) return;
    const dt = Math.min(rawDelta, 1 / 20);
    const m = sim.current;
    const t = reduced ? 0 : state.clock.elapsedTime;
    const { hovered } = ui.get();
    const { product: p, wall } = stage;

    if (!reduced) m.orbit += dt * (hovered === null ? 0.16 : 0.04);

    // Ledakan: tiap gantungan berangkat sedikit setelah yang lain.
    const delay = (index / count) * 0.25;
    const burst = smoothstep(stage.spread, delay, delay + 0.75);
    const angle = (index / count) * Math.PI * 2 + m.orbit + Math.PI / 2;
    const rx = tall ? 1.35 : 3.5, rz = 2.2;
    const orbit = {
      x: Math.cos(angle) * rx,
      y: tall ? Math.sin(angle) * 1.1 + 0.65 : Math.sin(angle) * -0.42 + 0.15,
      z: tall ? Math.sin(angle * 2) * 0.8 : Math.sin(angle) * rz,
    };
    const step = tall ? 1.7 : 2.5;
    const row = {
      x: (index - (count - 1) / 2) * step + Math.sin(t * 0.2 + index) * 0.3,
      y: (index % 2 ? -0.6 : -1.6) + Math.sin(t * 0.35 + index * 2) * 0.2,
      z: -1.6,
    };

    let x = lerp(p.x, orbit.x, burst), y = lerp(p.y, orbit.y, burst), z = lerp(p.z, orbit.z, burst);
    let scale = lerp(lead ? p.scale : 0, tall ? 0.32 : 0.58, burst);
    let ry = lerp(p.ry, Math.PI * 4 + Math.sin(t * 0.4 + index * 1.7) * 0.55, burst);
    const w = smoothstep(wall, 0, 1);
    x = lerp(x, row.x, w); y = lerp(y, row.y, w); z = lerp(z, row.z, w);
    scale = lerp(scale, 0.72, w);

    m.hover = damp(m.hover, hovered === index ? 1 : 0, 9, dt);
    scale *= 1 + m.hover * 0.28;

    const calm = 1 - burst * 0.4;
    if (!reduced) {
      y += Math.sin(t * 0.9 + index) * 0.06 * calm;
      ry += Math.sin(t * 0.45) * 0.22 * (lead ? 1 - burst : 0);
    }
    if (!m.placed) { g.position.set(x, reduced ? y : y + 5, z); g.rotation.y = ry; g.scale.setScalar(Math.max(scale, 1e-4)); m.placed = true; }
    const k = reduced ? 60 : 7;
    g.position.set(damp(g.position.x, x, k, dt), damp(g.position.y, y, k, dt), damp(g.position.z, z, k, dt));
    const near = burst > 0.5 || w > 0;
    const mouse = (near ? 0.12 : 0.32);
    g.rotation.x = damp(g.rotation.x, p.rx * (1 - burst) - state.pointer.y * mouse * 0.6, 5, dt);
    g.rotation.y = damp(g.rotation.y, ry + state.pointer.x * mouse, 6, dt);
    g.scale.setScalar(Math.max(damp(g.scale.x, scale, 8, dt), 1e-4));
    // Digambar beberapa frame selagi masih sekecil titik, supaya model dan teksturnya sudah siap sebelum menyebar.
    const warming = m.warm > 0;
    g.visible = warming || (g.scale.x > 0.01 && g.position.y < 6.5);
    if (warming && --m.warm === 0) onWarm(index);

    // Bandul: kecepatan scroll dan gerak mendatar membuat gantungan berayun dari ring-nya.
    if (!reduced) {
      const vx = (g.position.x - m.lastX) / Math.max(dt, 1e-3);
      m.lastX = g.position.x;
      const push = THREE.MathUtils.clamp(input.scrollVelocity * 0.05 * (index % 2 ? -1 : 1) - vx * 0.5, -5, 5);
      m.speed += (-26 * m.angle - 2.4 * m.speed + push) * dt;
      m.angle += m.speed * dt;
      s.rotation.z = m.angle + Math.sin(t * 0.8 + index) * 0.018;
      s.rotation.x = m.angle * 0.35;
    }
    if (halo.current) {
      // Cahaya selalu di belakang gantungan, ke mana pun ia diputar.
      halo.current.position.set(0, 0, -1).applyQuaternion(turned.copy(g.quaternion).invert());
      halo.current.material.opacity = m.hover * 0.4;
      halo.current.visible = m.hover > 0.01;
    }
  });

  return (
    <group
      ref={root}
      onPointerOver={interactive ? (e) => { if (fromUi(e)) return; e.stopPropagation(); ui.set({ hovered: index }); } : undefined}
      onPointerOut={interactive ? () => { if (ui.get().hovered === index) ui.set({ hovered: null }); } : undefined}
      onClick={interactive ? (e) => { if (fromUi(e) || e.delta > 8) return; e.stopPropagation(); onOpen(index); } : undefined}
    >
      <sprite ref={halo} scale={6} visible={false} raycast={() => null}>
        <spriteMaterial map={glow} color={look.glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <mesh visible={false}><boxGeometry args={[2.6, HEIGHT, 0.8]} /></mesh>
      <group ref={swing} position-y={PIVOT_Y}>
        <group position-y={-PIVOT_Y}>
          <Suspense fallback={null}>
            {lead ? (
              <Suspense fallback={<KeychainModel url={look.lite} />}><KeychainModel url={look.model} onReady={ready} /></Suspense>
            ) : <KeychainModel url={look.lite} onReady={ready} />}
          </Suspense>
        </group>
      </group>
    </group>
  );
}
