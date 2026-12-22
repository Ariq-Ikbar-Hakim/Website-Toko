"use client";
import { Suspense, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { Product } from "../lib/products";
import { input, stage } from "../lib/stage";
import { ui, useUi } from "../lib/ui-store";
import { KeychainModel, PIVOT_Y } from "./KeychainModel";
import { glowTexture } from "./textures";

const { damp, lerp, smoothstep } = THREE.MathUtils;
const fromUi = (e: ThreeEvent<PointerEvent | MouseEvent>) =>
  e.nativeEvent.target instanceof Element && !!e.nativeEvent.target.closest("a, button, [data-ui]");

/** Satu gantungan: mengikuti pose utama, menyebar ke orbit, atau maju saat dipilih. */
export function Charm({ product, index, count, tall, reduced }: { product: Product; index: number; count: number; tall: boolean; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const swing = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Sprite>(null);
  const interactive = useUi((s) => s.galleryOpen);
  // Kunci: apakah gantungan ini sudah pernah diletakkan (frame pertama tanpa peredaman).
  const sim = useRef({ placed: false, angle: 0, speed: 0, focus: 0, hover: 0, orbit: 0, lastX: 0 });
  const glow = useMemo(() => glowTexture(), []);

  useFrame((state, rawDelta) => {
    const g = root.current, s = swing.current;
    if (!g || !s) return;
    const dt = Math.min(rawDelta, 1 / 20);
    const m = sim.current;
    const t = reduced ? 0 : state.clock.elapsedTime;
    const { selected, hovered } = ui.get();
    const { product: p, wall } = stage;
    const isSelected = selected === index;

    // Orbit berhenti pelan-pelan saat ada produk yang dilihat dari dekat.
    if (!reduced && selected === null) m.orbit += dt * (hovered === null ? 0.16 : 0.04);

    // Ledakan: tiap gantungan berangkat sedikit setelah yang lain.
    const delay = (index / count) * 0.25;
    const burst = smoothstep(stage.spread, delay, delay + 0.75);
    const angle = (index / count) * Math.PI * 2 + m.orbit + Math.PI / 2;
    const rx = tall ? 1.55 : 3.5, rz = 2.2;
    const orbit = {
      x: Math.cos(angle) * rx,
      y: tall ? Math.sin(angle) * 1.95 + 0.25 : Math.sin(angle) * -0.42 - 0.3,
      z: tall ? Math.sin(angle * 2) * 0.8 : Math.sin(angle) * rz,
    };
    const step = tall ? 1.7 : 2.5;
    const row = {
      x: (index - (count - 1) / 2) * step + Math.sin(t * 0.2 + index) * 0.3,
      y: (index % 2 ? -0.7 : -1.9) + Math.sin(t * 0.35 + index * 2) * 0.2,
      z: -1.6,
    };

    const lead = index === 0;
    let x = lerp(p.x, orbit.x, burst), y = lerp(p.y, orbit.y, burst), z = lerp(p.z, orbit.z, burst);
    let scale = lerp(lead ? p.scale : 0, tall ? 0.5 : 0.62, burst);
    let ry = lerp(p.ry, Math.PI * 4 + Math.sin(t * 0.4 + index * 1.7) * 0.55, burst);
    const w = smoothstep(wall, 0, 1);
    x = lerp(x, row.x, w); y = lerp(y, row.y, w); z = lerp(z, row.z, w);
    scale = lerp(scale, 0.72, w);

    m.hover = damp(m.hover, hovered === index && selected === null ? 1 : 0, 9, dt);
    m.focus = damp(m.focus, isSelected ? 1 : 0, 4.5, dt);
    scale *= 1 + m.hover * 0.28;
    if (selected !== null && !isSelected) scale = 0;
    if (m.focus > 0.001) {
      const f = m.focus;
      x = lerp(x, tall ? 0 : -1.35, f); y = lerp(y, tall ? 0.75 : -0.3, f); z = lerp(z, tall ? 2.4 : 3.2, f);
      scale = lerp(scale, tall ? 0.85 : 0.95, f);
      ry = lerp(ry, Math.PI * 4 + state.pointer.x * 0.9 + Math.sin(t * 0.7) * 0.25, f);
    }

    const calm = 1 - burst * 0.4;
    if (!reduced) {
      y += Math.sin(t * 0.9 + index) * 0.06 * calm;
      ry += Math.sin(t * 0.45) * 0.22 * (lead ? 1 - burst : 0);
    }
    if (!m.placed) { g.position.set(x, reduced ? y : y + 5, z); g.rotation.y = ry; g.scale.setScalar(Math.max(scale, 1e-4)); m.placed = true; }
    const k = reduced ? 60 : 7;
    g.position.set(damp(g.position.x, x, k, dt), damp(g.position.y, y, k, dt), damp(g.position.z, z, k, dt));
    const near = burst > 0.5 || w > 0 || m.focus > 0.01;
    const mouse = near ? 0.12 : 0.32;
    g.rotation.x = damp(g.rotation.x, p.rx * (1 - burst) - state.pointer.y * mouse * 0.6, 5, dt);
    g.rotation.y = damp(g.rotation.y, ry + state.pointer.x * mouse, 6, dt);
    g.scale.setScalar(Math.max(damp(g.scale.x, scale, 8, dt), 1e-4));
    g.visible = g.scale.x > 0.01 && g.position.y < 6.5;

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
      const glowing = Math.max(m.hover, m.focus * 0.8);
      halo.current.material.opacity = glowing * 0.4;
      halo.current.visible = glowing > 0.01;
    }
  });

  return (
    <group
      ref={root}
      onPointerOver={interactive ? (e) => { if (fromUi(e)) return; e.stopPropagation(); ui.set({ hovered: index }); } : undefined}
      onPointerOut={interactive ? () => { if (ui.get().hovered === index) ui.set({ hovered: null }); } : undefined}
      onClick={interactive ? (e) => { if (fromUi(e) || e.delta > 8) return; e.stopPropagation(); ui.set({ selected: index, hovered: null }); } : undefined}
    >
      <sprite ref={halo} position={[0, 0, -0.6]} scale={6} visible={false} raycast={() => null}>
        <spriteMaterial map={glow} color={product.glow} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <group ref={swing} position-y={PIVOT_Y}>
        <group position-y={-PIVOT_Y}>
          <Suspense fallback={null}>
            <KeychainModel product={product} />
          </Suspense>
        </group>
      </group>
    </group>
  );
}
