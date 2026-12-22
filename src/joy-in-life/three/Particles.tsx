"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { input } from "../lib/stage";

const vertex = /* glsl */ `
  attribute float aSeed;
  uniform float uTime, uSize, uScroll;
  varying float vSeed, vFade;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * .16 + aSeed * 40.) * .5;
    p.y = mod(p.y + uTime * (.05 + aSeed * .09) + uScroll * (.4 + aSeed) + 5., 10.) - 5.;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (.35 + aSeed * aSeed) * (9. / -mv.z);
    vSeed = aSeed;
    vFade = (.45 + .55 * sin(uTime * (.4 + aSeed) + aSeed * 60.)) * smoothstep(5., 3.6, abs(p.y));
  }`;
const fragment = /* glsl */ `
  varying float vSeed, vFade;
  void main() {
    float d = length(gl_PointCoord - .5);
    float a = smoothstep(.5, .0, d);
    vec3 c = vSeed > .82 ? vec3(1., .36, .36) : vec3(1.);
    gl_FragColor = vec4(c * a * a * vFade * .7, 0.);
  }`;

/** Butiran cahaya; semua gerakannya dihitung di GPU. */
export function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    // Acak yang tetap sama tiap render.
    const rand = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    const pos = new Float32Array(count * 3), seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos.set([(rand(i) - 0.5) * 15, (rand(i + 500) - 0.5) * 10, rand(i + 900) * 9 - 6], i * 3);
      seed[i] = rand(i + 1300);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uSize: { value: 8 }, uScroll: { value: 0 } }), []);

  useFrame((_, delta) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uSize.value = 9 * dpr;
    if (reduced) return;
    u.uTime.value += Math.min(delta, 0.05);
    u.uScroll.value += input.scrollVelocity * 0.0006;
  });

  return (
    <points geometry={geometry} frustumCulled={false} raycast={() => null}>
      <shaderMaterial
        ref={mat} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment}
        transparent depthWrite={false} blending={THREE.CustomBlending} blendSrc={THREE.OneFactor} blendDst={THREE.OneFactor}
        blendSrcAlpha={THREE.ZeroFactor} blendDstAlpha={THREE.OneFactor}
      />
    </points>
  );
}
