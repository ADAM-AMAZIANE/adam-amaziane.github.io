"use client";

import { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const mouse = { x: 0, y: 0 };

const vertexShader = `
uniform float uTime;
uniform float uSize;
attribute float aScale;
varying float vMix;
varying float vTwinkle;
void main() {
  vec3 p = position;
  float wave = sin(uTime * 0.7 + position.y * 2.5) * 0.04;
  p += normalize(position) * wave;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * aScale * (1.0 / -mv.z);
  vMix = (position.y + 1.6) / 3.2;
  vTwinkle = 0.65 + 0.35 * sin(uTime * 2.0 + aScale * 6.2831);
  gl_Position = projectionMatrix * mv;
}
`;

const fragmentShader = `
varying float vMix;
varying float vTwinkle;
void main() {
  float d = distance(gl_PointCoord, vec2(0.5));
  float alpha = smoothstep(0.5, 0.08, d);
  vec3 cyan = vec3(0.133, 0.827, 0.933);
  vec3 violet = vec3(0.655, 0.545, 0.98);
  vec3 col = mix(cyan, violet, clamp(vMix, 0.0, 1.0));
  gl_FragColor = vec4(col, alpha * 0.85 * vTwinkle);
}
`;

function NeuralCore({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);
  const icoA = useRef<THREE.Mesh>(null);
  const icoB = useRef<THREE.Mesh>(null);

  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(1 - y * y, 0));
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * r * 1.55;
      positions[i * 3 + 1] = y * 1.55;
      positions[i * 3 + 2] = Math.sin(theta) * r * 1.55;
      scales[i] = Math.random() * 1.4 + 0.4;
    }
    return { positions, scales };
  }, [count]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (points.current) {
      const mat = points.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
    }
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.y * 0.18,
        0.04
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        mouse.x * 0.08,
        0.04
      );
    }
    if (icoA.current) {
      icoA.current.rotation.y -= delta * 0.12;
      icoA.current.rotation.x += delta * 0.05;
    }
    if (icoB.current) {
      icoB.current.rotation.y += delta * 0.09;
      icoB.current.rotation.z -= delta * 0.06;
    }
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uTime: { value: 0 },
            uSize: {
              value:
                26 *
                (typeof window !== "undefined"
                  ? Math.min(window.devicePixelRatio || 1, 2)
                  : 1),
            },
          }}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </points>
      <mesh ref={icoA}>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.1} />
      </mesh>
      <mesh ref={icoB}>
        <octahedronGeometry args={[2.55, 0]} />
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  const count = window.innerWidth < 768 ? 1400 : 2800;
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.6], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <NeuralCore count={count} />
    </Canvas>
  );
}
