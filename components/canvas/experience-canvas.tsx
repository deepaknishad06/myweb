"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { PerformanceMonitor } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { CatmullRomCurve3, Color, Group, ShaderMaterial, Vector2, Vector3 } from "three";
import { gsap } from "gsap";
import { useSiteStore } from "@/store/site-store";

const orbVertex = `
uniform float uTime;
uniform vec2 uPointer;
uniform float uBurst;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  float drift = sin(p.y * 3.2 + uTime * 0.45) * cos(p.x * 2.8 - uTime * 0.3);
  float cursor = exp(-distance(uv, 0.5 + uPointer * 0.12) * 7.0);
  float burst = exp(-max(uBurst, 0.0) * 1.8);
  p += normal * (drift * 0.035 + cursor * 0.045 + burst * 0.22);
  vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
  vViewPosition = -viewPosition.xyz;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * viewPosition;
}`;

const orbFragment = `
uniform float uTime;
uniform float uProgress;
varying vec3 vNormal;
varying vec3 vViewPosition;
varying vec2 vUv;
void main() {
  vec3 viewDirection = normalize(vViewPosition);
  float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDirection), 0.0), 2.5);
  vec3 blue = vec3(0.10, 0.31, 0.95);
  vec3 violet = vec3(0.43, 0.22, 0.92);
  vec3 cyan = vec3(0.13, 0.74, 0.89);
  float bands = sin(vUv.y * 10.0 + uTime * 0.16 + uProgress * 3.5) * 0.5 + 0.5;
  vec3 color = mix(blue, violet, bands * 0.68);
  color = mix(color, cyan, smoothstep(0.7, 1.0, fresnel) * 0.42);
  color += vec3(0.26, 0.12, 0.55) * pow(fresnel, 3.0);
  gl_FragColor = vec4(color, 0.73 + fresnel * 0.24);
}`;

const particleVertex = `
uniform float uTime;
uniform float uProgress;
uniform float uBurst;
attribute float aSize;
varying float vOpacity;
void main() {
  vec3 p = position;
  float phase = uTime * 0.11 + aSize * 2.3;
  float burst = exp(-max(uBurst, 0.0) * 1.8);
  p *= 1.0 + burst * 1.1;
  p.x += sin(phase + position.y * 1.4) * 0.12;
  p.y += cos(phase + position.x * 1.1) * 0.12;
  p.z += sin(phase * 0.7 + position.z) * 0.18;
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = aSize * (32.0 / -mvPosition.z);
  vOpacity = 0.38 + 0.35 * sin(phase + position.z * 2.0);
}`;

const particleFragment = `
uniform float uTime;
varying float vOpacity;
void main() {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  float glow = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
  vec3 color = mix(vec3(0.20, 0.45, 1.0), vec3(0.62, 0.38, 0.95), gl_PointCoord.y);
  gl_FragColor = vec4(color, glow * vOpacity);
}`;

function useWebGLSupport() {
  const [supported] = useState(() => {
    if (typeof document === "undefined") return false;
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl");
    const loseContext = context?.getExtension("WEBGL_lose_context");
    loseContext?.loseContext();
    return Boolean(context);
  });
  return supported;
}

function WorldScene({ reduced }: { reduced: boolean }) {
  const { camera, advance } = useThree();
  const theme = useSiteStore((state) => state.theme);
  const hero = useRef<Group>(null);
  const pointer = useRef(new Vector2());
  const time = useRef(0);
  const burstStart = useRef(-1000);
  const cameraTarget = useRef(new Vector3());
  const lookTarget = useRef(new Vector3());
  const orbMaterial = useRef<ShaderMaterial>(null);
  const particleMaterial = useRef<ShaderMaterial>(null);
  const cameraPath = useMemo(
    () =>
      new CatmullRomCurve3(
        [
          new Vector3(0, 0.15, 8.8),
          new Vector3(0.18, -5, 9.2),
          new Vector3(-0.2, -11, 9.6),
          new Vector3(0.28, -17, 10.4),
          new Vector3(0, -23, 9.8),
          new Vector3(-0.22, -29, 10),
          new Vector3(0.1, -35, 9.5),
          new Vector3(0, -41, 9),
        ],
        false,
        "catmullrom",
        0.5,
      ),
    [],
  );
  const lookPath = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(0, 0, 0),
        new Vector3(0, -5.7, 0),
        new Vector3(0, -11.5, 0),
        new Vector3(0, -17.5, 0),
        new Vector3(0, -23.5, 0),
        new Vector3(0, -29.5, 0),
        new Vector3(0, -35.5, 0),
        new Vector3(0, -41.5, 0),
      ]),
    [],
  );
  const particleGeometry = useMemo(() => {
    const count = reduced ? 420 : 1650;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const angle = i * 2.39996;
      const radius = 2.1 + (((i * 17) % 100) / 100) * 3.4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle * 0.72) * radius * 0.66;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.4;
      sizes[i] = 0.35 + ((i * 13) % 70) / 100;
    }
    return { positions, sizes, count };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const tick = (time: number) => advance(time * 1000);
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [advance, reduced]);

  useEffect(() => {
    if (!reduced) return;
    const renderStaticFrame = () => advance(performance.now());
    renderStaticFrame();
    return useSiteStore.subscribe((state, previous) => {
      if (state.scrollProgress !== previous.scrollProgress || state.theme !== previous.theme) {
        renderStaticFrame();
      }
    });
  }, [advance, reduced]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      );
    };
    const onOrientation = (event: DeviceOrientationEvent) => {
      pointer.current.set(
        Math.max(-1, Math.min(1, (event.gamma ?? 0) / 40)),
        Math.max(-1, Math.min(1, (event.beta ?? 0) / 65)),
      );
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        event.key.toLowerCase() !== "p" ||
        (target instanceof HTMLElement &&
          target.matches("input, textarea, [contenteditable='true']"))
      )
        return;
      burstStart.current = time.current;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useFrame((_, delta) => {
    if (!reduced) time.current += Math.min(delta, 0.05);
    const t = Math.max(0, Math.min(1, useSiteStore.getState().scrollProgress));
    cameraPath.getPointAt(t, cameraTarget.current);
    lookPath.getPointAt(t, lookTarget.current);
    const smoothing = reduced ? 1 : 1 - Math.exp(-delta * 2.1);
    camera.position.lerp(cameraTarget.current, smoothing);
    camera.lookAt(lookTarget.current);
    if (hero.current) {
      hero.current.rotation.y += reduced ? 0 : delta * 0.055;
      hero.current.rotation.x += (pointer.current.y * 0.075 - hero.current.rotation.x) * smoothing;
      hero.current.rotation.z += (pointer.current.x * 0.035 - hero.current.rotation.z) * smoothing;
    }
    if (orbMaterial.current) {
      orbMaterial.current.uniforms.uTime.value = time.current;
      orbMaterial.current.uniforms.uProgress.value = t;
      orbMaterial.current.uniforms.uPointer.value.copy(pointer.current);
      orbMaterial.current.uniforms.uBurst.value = time.current - burstStart.current;
    }
    if (particleMaterial.current) {
      particleMaterial.current.uniforms.uTime.value = time.current;
      particleMaterial.current.uniforms.uProgress.value = t;
      particleMaterial.current.uniforms.uBurst.value = time.current - burstStart.current;
    }
  });

  return (
    <>
      <color attach="background" args={[theme === "dark" ? "#05060a" : "#e8ebf3"]} />
      <fog attach="fog" args={[theme === "dark" ? "#05060a" : "#e8ebf3", 16, 48]} />
      <ambientLight intensity={0.42} />
      <pointLight position={[4, 1, 4]} color="#3b82f6" intensity={20} distance={20} />
      <pointLight position={[-4, -2, -1]} color="#8b5cf6" intensity={14} distance={18} />
      <group ref={hero} position={[0, 0, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.62, 5]} />
          <shaderMaterial
            ref={orbMaterial}
            vertexShader={orbVertex}
            fragmentShader={orbFragment}
            transparent
            uniforms={{
              uTime: { value: 0 },
              uProgress: { value: 0 },
              uPointer: { value: new Vector2() },
              uBurst: { value: 1000 },
            }}
          />
        </mesh>
        <mesh rotation={[0.5, 0.3, 0.3]}>
          <torusGeometry args={[2.3, 0.009, 8, 180]} />
          <meshBasicMaterial color="#6a88ff" transparent opacity={0.52} />
        </mesh>
        <mesh rotation={[-0.7, 0.1, -0.5]}>
          <torusGeometry args={[2.65, 0.006, 8, 180]} />
          <meshBasicMaterial color="#a17af5" transparent opacity={0.36} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particleGeometry.positions, 3]}
              count={particleGeometry.count}
            />
            <bufferAttribute
              attach="attributes-aSize"
              args={[particleGeometry.sizes, 1]}
              count={particleGeometry.count}
            />
          </bufferGeometry>
          <shaderMaterial
            ref={particleMaterial}
            vertexShader={particleVertex}
            fragmentShader={particleFragment}
            transparent
            depthWrite={false}
            uniforms={{ uTime: { value: 0 }, uProgress: { value: 0 }, uBurst: { value: 1000 } }}
          />
        </points>
      </group>
      <group position={[0, -6.8, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshPhysicalMaterial
            color="#98b9ff"
            metalness={0.26}
            roughness={0.14}
            transmission={0.82}
            thickness={1.3}
          />
        </mesh>
        <mesh rotation={[1.05, 0.3, 0]}>
          <torusGeometry args={[1.7, 0.012, 8, 144]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
        </mesh>
        <pointLight color="#22d3ee" intensity={9} distance={6} />
      </group>
      <group position={[0, -12.3, -1]}>
        {Array.from({ length: 6 }, (_, index) => {
          const angle = (index / 6) * Math.PI * 2;
          return (
            <mesh
              key={index}
              position={[Math.cos(angle) * 2.7, Math.sin(angle) * 1.2, 0]}
              rotation={[0, 0, angle]}
            >
              <octahedronGeometry args={[0.36 + (index % 2) * 0.12]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? "#375dbd" : "#6e44aa"}
                emissive={index % 2 === 0 ? "#142854" : "#24123b"}
                metalness={0.62}
                roughness={0.28}
              />
            </mesh>
          );
        })}
      </group>
      <group position={[0, -18.4, -1.5]}>
        {[0, 1, 2, 3, 4].map((index) => (
          <mesh
            key={index}
            position={[
              Math.sin(index * 1.27) * 2.45,
              Math.cos(index * 1.27) * 1.4,
              -Math.abs(2 - index) * 0.38,
            ]}
            rotation={[0, 0.08, (index - 2) * 0.045]}
          >
            <planeGeometry args={[1.42, 0.92]} />
            <meshBasicMaterial
              color={index === 2 ? "#516ba6" : "#222a3b"}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
        <mesh rotation={[0.15, 0, 0]}>
          <torusGeometry args={[3.4, 0.01, 8, 128]} />
          <meshBasicMaterial color="#5974c1" transparent opacity={0.42} />
        </mesh>
      </group>
      <group position={[0, -24, 0]}>
        {Array.from({ length: 34 }, (_, index) => (
          <mesh
            key={index}
            position={[
              ((index % 6) - 2.5) * 0.95,
              (Math.floor(index / 6) - 2) * 0.65,
              (index % 4) * 0.14 - 0.3,
            ]}
            rotation={[0, 0, ((index % 7) - 3) * 0.08]}
          >
            <boxGeometry args={[0.48, 0.48, 0.08]} />
            <meshStandardMaterial
              color={new Color().setHSL(0.59 + (index % 5) * 0.025, 0.58, 0.49)}
              metalness={0.45}
              roughness={0.3}
              emissive="#132348"
            />
          </mesh>
        ))}
      </group>
      <group position={[0, -30, -0.5]}>
        {[0, 1, 2, 3].map((index) => (
          <mesh
            key={index}
            position={[(index - 1.5) * 1.35, 0, 0]}
            rotation={[0, 0, index % 2 ? 0.08 : 0]}
          >
            <torusGeometry args={[0.82, 0.018, 8, 96]} />
            <meshBasicMaterial
              color={["#3b82f6", "#8b5cf6", "#22d3ee", "#f472b6"][index]}
              transparent
              opacity={0.62}
            />
          </mesh>
        ))}
      </group>
      <group position={[0, -36, 0]}>
        <mesh rotation={[Math.PI / 2.25, 0, 0]}>
          <torusKnotGeometry args={[1.1, 0.045, 120, 10, 2, 5]} />
          <meshStandardMaterial
            color="#718cf7"
            metalness={0.72}
            roughness={0.2}
            emissive="#26305d"
          />
        </mesh>
        <pointLight color="#8b5cf6" intensity={10} distance={8} />
      </group>
    </>
  );
}

export function ExperienceCanvas() {
  const supported = useWebGLSupport();
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.hardwareConcurrency <= 4 ||
      window.innerWidth < 680
    );
  });

  if (!supported) return <div className="canvas-fallback" aria-hidden="true" />;

  return (
    <div className="experience-canvas" aria-hidden="true">
      <Canvas
        frameloop="never"
        dpr={reduced ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 0, 8.8], fov: 36, near: 0.1, far: 80 }}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        fallback={<div className="canvas-fallback" />}
      >
        <PerformanceMonitor onDecline={() => setReduced(true)}>
          <WorldScene reduced={reduced} />
          {!reduced && (
            <EffectComposer multisampling={0}>
              <Bloom
                intensity={0.55}
                luminanceThreshold={0.48}
                luminanceSmoothing={0.18}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.18} darkness={0.48} />
            </EffectComposer>
          )}
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
