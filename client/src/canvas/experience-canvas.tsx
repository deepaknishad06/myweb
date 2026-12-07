import { useFrame, useThree } from "@react-three/fiber";
import { Physics, RigidBody, type RapierRigidBody } from "@react-three/rapier";
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { useEffect, useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  AdditiveBlending,
  Group,
  Mesh,
  PerspectiveCamera,
  Plane,
  Points,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
} from "three";
import particlesVertex from "@/shaders/particles.vert.glsl?raw";
import particlesFragment from "@/shaders/particles.frag.glsl?raw";
import { projects } from "@shared/projects";
import { services } from "@shared/services";
import { useSiteStore } from "@/store/site-store";

const chromaticOffset = new Vector2(0.00032, 0.00032);
const heroParticleColor = new Color("#8EB4FF");
const contactParticleColor = new Color("#78DDF2");
const palette = ["#3B82F6", "#8B5CF6", "#22D3EE", "#F472B6"];
const projectCardVertexShader = `
  uniform float uTime;
  uniform float uHover;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 point = position;
    point.z += sin(uv.x * 31.0 + uTime * 2.6) * sin(uv.y * 19.0 - uTime) * 0.04 * uHover;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
  }
`;
const projectCardFragmentShader = `
  uniform sampler2D uMap;
  uniform vec3 uAccent;
  uniform float uTime;
  uniform float uHover;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    uv.x += sin(uv.y * 24.0 + uTime * 2.0) * uHover * 0.008;
    vec4 color = texture2D(uMap, uv);
    float edgeGlow = smoothstep(0.5, 0.0, abs(vUv.x - 0.5)) * uHover;
    gl_FragColor = vec4(color.rgb + uAccent * edgeGlow * 0.13, color.a);
  }
`;

function createTextTexture(
  text: string,
  foreground = "#E6E8EF",
  background = "rgba(8,12,24,0.96)",
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the 3D label canvas.");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "rgba(162,185,255,0.42)";
  context.lineWidth = 3;
  context.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
  context.fillStyle = foreground;
  context.font = "600 84px 'JetBrains Mono', monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createCodeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the code display texture.");
  const background = context.createLinearGradient(0, 0, 1024, 640);
  background.addColorStop(0, "#0b1120");
  background.addColorStop(1, "#101426");
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#182139";
  context.fillRect(0, 0, canvas.width, 48);
  for (let index = 0; index < 3; index += 1) {
    context.beginPath();
    context.fillStyle = ["#ff758f", "#ffd166", "#70d6a5"][index];
    context.arc(25 + index * 22, 24, 6, 0, Math.PI * 2);
    context.fill();
  }
  const lines = [
    ["const", "#9dbeff"], [" portfolio = {", "#e7ebf5"],
    ["  name: 'Deepak Nishad',", "#b8c5dc"],
    ["  stack: ['React', 'Node.js'],", "#a9bdfa"],
    ["  database: 'MongoDB',", "#89dfc2"],
    ["  build: () => 'useful software'", "#d4b8ff"],
    ["};", "#e7ebf5"],
    ["", "#e7ebf5"],
    ["export default portfolio;", "#9dbeff"],
  ] as const;
  context.font = "28px 'JetBrains Mono', monospace";
  lines.forEach(([line, color], index) => {
    context.fillStyle = "#65738c";
    context.fillText(String(index + 1).padStart(2, "0"), 30, 104 + index * 52);
    context.fillStyle = color;
    context.fillText(line, 88, 104 + index * 52);
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function LabelPlane({
  text,
  position,
  scale = [1.1, 0.55, 1],
  color = "#E6E8EF",
}: {
  text: string;
  position: [number, number, number];
  scale?: [number, number, number];
  color?: string;
}) {
  const texture = useMemo(() => createTextTexture(text, color), [text, color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

function MernOrb({
  letter,
  label,
  color,
  position,
}: {
  letter: string;
  label: string;
  color: string;
  position: [number, number, number];
}) {
  const texture = useMemo(() => createTextTexture(letter, "#F2F5FF", `${color}D8`), [letter, color]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.31, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          map={texture}
          roughness={0.12}
          metalness={0.38}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive={color}
          emissiveIntensity={0.18}
        />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <planeGeometry args={[0.92, 0.18]} />
        <meshBasicMaterial color="#c6d3f8" transparent opacity={0.8} />
      </mesh>
      <LabelPlane text={label} position={[0, -0.5, 0.012]} scale={[0.9, 0.16, 1]} color="#c6d3f8" />
    </group>
  );
}

function MernOrbit() {
  const orbit = useRef<Group | null>(null);
  useFrame((state, delta) => {
    if (orbit.current) orbit.current.rotation.z += delta * 0.045;
    if (orbit.current) orbit.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
  });
  return (
    <group ref={orbit} position={[2.35, 0.05, 0]}>
      <MernOrb letter="M" label="MONGODB" color="#398E73" position={[0, 2.3, 0]} />
      <MernOrb letter="E" label="EXPRESS" color="#8B75D6" position={[2.3, 0, 0]} />
      <MernOrb letter="R" label="REACT" color="#388FC2" position={[0, -2.3, 0]} />
      <MernOrb letter="N" label="NODE.JS" color="#75A64C" position={[-2.3, 0, 0]} />
    </group>
  );
}

function HeroLaptop() {
  const screen = useMemo(() => createCodeTexture(), []);
  const laptop = useRef<Group | null>(null);
  useEffect(() => () => screen.dispose(), [screen]);
  useFrame((state) => {
    if (laptop.current) {
      laptop.current.rotation.y = -0.12 + Math.sin(state.clock.elapsedTime * 0.19) * 0.035;
      laptop.current.position.y = Math.sin(state.clock.elapsedTime * 0.32) * 0.08;
    }
  });
  return (
    <group ref={laptop} position={[2.4, -0.2, 0]} scale={0.84}>
      <mesh position={[0, -0.88, 0]}>
        <boxGeometry args={[3.8, 0.16, 2.35]} />
        <meshPhysicalMaterial color="#6e7c9a" metalness={0.86} roughness={0.25} clearcoat={0.9} />
      </mesh>
      <mesh position={[0, -0.79, 0.04]}>
        <boxGeometry args={[3.52, 0.035, 2.05]} />
        <meshStandardMaterial color="#182033" metalness={0.5} roughness={0.45} />
      </mesh>
      <mesh position={[0, -0.76, 0.78]}>
        <boxGeometry args={[0.7, 0.008, 0.36]} />
        <meshStandardMaterial color="#34415d" metalness={0.65} roughness={0.3} />
      </mesh>
      <group position={[0, 0.12, -1.02]}>
        <mesh>
          <boxGeometry args={[3.64, 2.08, 0.13]} />
          <meshPhysicalMaterial color="#8c9bbb" metalness={0.76} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0, 0.071]}>
          <planeGeometry args={[3.42, 1.87]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[0, -0.77, -0.95]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 3.55, 18]} />
        <meshStandardMaterial color="#7583a1" metalness={0.9} roughness={0.22} />
      </mesh>
    </group>
  );
}

function ParticleField({ contact = false }: { contact?: boolean }) {
  const points = useRef<Points | null>(null);
  const lastBurst = useRef(0);
  const explosion = useRef(0);
  const tier = useSiteStore((state) => state.deviceTier);
  const { size } = useThree();
  const count = size.width <= 599
    ? (contact ? 320 : 1400)
    : size.width <= 1023
      ? (contact ? 620 : 2300)
      : tier === "high"
        ? (contact ? 2400 : 7200)
        : tier === "medium"
          ? (contact ? 900 : 3200)
          : (contact ? 320 : 1200);
  const geometry = useMemo(() => {
    const result = new BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const radius = Math.pow(Math.random(), 0.68) * (contact ? 2.9 : 5.2);
      const angle = Math.random() * Math.PI * 2;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = Math.sin(angle) * radius;
      positions[index * 3 + 2] = (Math.random() - 0.5) * (contact ? 1.5 : 6);
    }
    result.setAttribute("position", new BufferAttribute(positions, 3));
    return result;
  }, [contact, count]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    const material = points.current?.material;
    if (!(material instanceof ShaderMaterial)) return;
    const site = useSiteStore.getState();
    if (site.burstSignal !== lastBurst.current) {
      lastBurst.current = site.burstSignal;
      explosion.current = 1;
    }
    explosion.current = Math.max(0, explosion.current - delta * 0.55);
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uPointer.value.set(site.pointer.x, site.pointer.y);
    material.uniforms.uExplosion.value = explosion.current;
  });

  return (
    <points ref={points} geometry={geometry} position={contact ? [0, 0, 0] : [2.4, 0, -1.4]}>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uPointSize: { value: tier === "high" ? 1.1 : 0.75 },
          uExplosion: { value: 0 },
          uPointer: { value: new Vector2() },
          uColor: { value: contact ? contactParticleColor : heroParticleColor },
        }}
        vertexShader={particlesVertex}
        fragmentShader={particlesFragment}
      />
    </points>
  );
}

function AboutWorld() {
  const core = useRef<Mesh | null>(null);
  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.09;
      core.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.13;
    }
  });
  return (
    <group position={[2.5, 0, -15]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.8, 5]} />
        <meshPhysicalMaterial
          color="#5679d8"
          roughness={0.12}
          metalness={0.4}
          transmission={0.38}
          thickness={1.2}
          clearcoat={1}
          emissive="#172858"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh scale={2.2}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#9ab4ff" wireframe transparent opacity={0.12} />
      </mesh>
      <LabelPlane text="{ }" position={[-2.3, 1.3, 0]} scale={[0.8, 0.4, 1]} color="#b4c5ff" />
      <LabelPlane text="</>" position={[2.25, 1.1, 0]} scale={[0.8, 0.4, 1]} color="#a8e8f4" />
      <LabelPlane text="=>" position={[2, -1.7, 0]} scale={[0.72, 0.34, 1]} color="#d5b9ff" />
      <pointLight color="#567eff" intensity={20} position={[0, 0, 2]} />
    </group>
  );
}

const physicsSkills = [
  "HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Node.js",
  "Express.js", "MongoDB", "Git", "Postman", "Vite",
];

function SkillPhysicsTile({ label, index }: { label: string; index: number }) {
  const body = useRef<RapierRigidBody | null>(null);
  const face = useMemo(() => createTextTexture(label, "#E4EAFA", "rgba(12,18,33,0.98)"), [label]);
  const lastThrow = useRef(0);
  const { camera, raycaster } = useThree();
  const position: [number, number, number] = [
    Math.sin(index * 2.4) * 2.1,
    Math.cos(index * 1.7) * 1.55,
    -29.5 + (index % 3) * 0.12,
  ];
  useEffect(() => () => face.dispose(), [face]);

  useFrame((state) => {
    const rigidBody = body.current;
    if (!rigidBody) return;
    const site = useSiteStore.getState();
    if (site.draggedSkill === label) {
      raycaster.setFromCamera(new Vector2(site.pointer.x, site.pointer.y), camera);
      const plane = new Plane(new Vector3(0, 0, 1), -position[2]);
      const intersection = raycaster.ray.intersectPlane(plane, new Vector3());
      if (intersection) {
        rigidBody.setTranslation(intersection, true);
        rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true);
      }
    } else {
      const elapsed = state.clock.elapsedTime + index;
      rigidBody.applyImpulse(
        { x: Math.sin(elapsed * 0.32) * 0.00014, y: Math.cos(elapsed * 0.29) * 0.00014, z: 0 },
        true,
      );
    }
    if (site.skillThrow.skill === label && site.skillThrow.count !== lastThrow.current) {
      lastThrow.current = site.skillThrow.count;
      rigidBody.applyImpulse({ x: site.skillThrow.vx * 1.3, y: site.skillThrow.vy * 1.3, z: 0 }, true);
    }
  });

  return (
    <RigidBody
      ref={body}
      position={position}
      colliders="cuboid"
      restitution={0.7}
      friction={0.25}
      linearDamping={0.45}
      angularDamping={1.2}
      mass={0.8}
    >
      <mesh>
        <boxGeometry args={[1.25, 0.58, 0.14]} />
        <meshPhysicalMaterial color="#27334f" roughness={0.26} metalness={0.7} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, 0.076]}>
        <planeGeometry args={[1.18, 0.49]} />
        <meshBasicMaterial map={face} toneMapped={false} />
      </mesh>
    </RigidBody>
  );
}

function SkillsWorld() {
  return (
    <group position={[0, 0, 0]}>
      <Physics gravity={[0, 0, 0]} timeStep={1 / 60}>
        {physicsSkills.map((label, index) => (
          <SkillPhysicsTile key={label} label={label} index={index} />
        ))}
      </Physics>
    </group>
  );
}

function ExperienceWorld() {
  return (
    <group position={[-0.4, 0, -45]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[2.5, 0.035, 8, 100, Math.PI]} />
        <meshStandardMaterial color="#5c86ff" emissive="#3457d9" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[-2.5, 0, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#82a2ff" emissive="#416fff" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[2.5, 0, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#b79bff" emissive="#7047e8" emissiveIntensity={1.8} />
      </mesh>
      <LabelPlane text="TECHCADD · 6 MONTHS" position={[-2.5, 0.45, 0.1]} scale={[2.1, 0.42, 1]} />
      <LabelPlane text="BCA · 2023—2026" position={[2.5, 0.45, 0.1]} scale={[1.8, 0.42, 1]} />
    </group>
  );
}

function ProjectWindow({ index }: { index: number }) {
  const project = projects[index];
  const faceMaterial = useRef<ShaderMaterial | null>(null);
  const face = useMemo(
    () => createTextTexture(project.shortName, "#E6E8EF", "rgba(7,11,22,0.96)"),
    [project.shortName],
  );
  const hoveredProject = useSiteStore((state) => state.hoveredProject);
  useEffect(() => () => face.dispose(), [face]);
  useFrame((state) => {
    if (!faceMaterial.current) return;
    faceMaterial.current.uniforms.uTime.value = state.clock.elapsedTime;
    faceMaterial.current.uniforms.uHover.value = hoveredProject === project.slug ? 1 : 0;
  });
  const angle = (index / projects.length) * Math.PI * 2;
  const radius = 4;
  const position: [number, number, number] = [
    Math.sin(angle) * radius,
    Math.cos(angle) * 1.05,
    -62 + Math.cos(angle) * radius * 0.52,
  ];
  return (
    <group position={position} rotation={[0, -angle * 0.28, 0]}>
      <mesh>
        <boxGeometry args={[2.2, 1.48, 0.1]} />
        <meshPhysicalMaterial color={project.accent} roughness={0.22} metalness={0.48} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[2.08, 1.35]} />
        <shaderMaterial
          ref={faceMaterial}
          uniforms={{
            uMap: { value: face },
            uAccent: { value: new Color(project.accent) },
            uTime: { value: 0 },
            uHover: { value: 0 },
          }}
          vertexShader={projectCardVertexShader}
          fragmentShader={projectCardFragmentShader}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, -0.88, 0]}>
        <boxGeometry args={[1.6, 0.035, 0.16]} />
        <meshStandardMaterial color="#8997b8" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function ProjectsWorld() {
  return <group position={[0, 0, 0]}>{projects.map((project, index) => <ProjectWindow index={index} key={project.slug} />)}</group>;
}

function ServicesWorld() {
  const cardTextures = useMemo(
    () => services.map((service) => createTextTexture(service.title.toUpperCase(), "#E5EAF6", "rgba(9,13,25,0.95)")),
    [],
  );
  useEffect(() => () => cardTextures.forEach((texture) => texture.dispose()), [cardTextures]);
  return (
    <group position={[0, 0, -77]}>
      {services.map((service, index) => {
        const angle = (index / services.length) * Math.PI * 2;
        const x = Math.sin(angle) * 4.3;
        const y = Math.cos(angle) * 1.7;
        return (
          <group key={service.slug} position={[x, y, Math.cos(angle) * 1.1]} rotation={[0, -angle * 0.35, 0]}>
            <mesh>
              <boxGeometry args={[2.5, 1.2, 0.08]} />
              <meshPhysicalMaterial color={palette[index % palette.length]} roughness={0.3} metalness={0.56} clearcoat={1} />
            </mesh>
            <mesh position={[0, 0, 0.045]}>
              <planeGeometry args={[2.36, 1.05]} />
              <meshBasicMaterial map={cardTextures[index]} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function ContactWorld() {
  const activity = useSiteStore((state) => state.contactActivity);
  const sphere = useRef<Mesh | null>(null);
  useFrame((_, delta) => {
    if (!sphere.current) return;
    const targetScale = 1.05 + activity * 0.4;
    sphere.current.scale.lerp(new Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 3));
    sphere.current.rotation.y += delta * 0.08;
  });
  return (
    <group position={[0, 0, -96]}>
      <mesh ref={sphere}>
        <icosahedronGeometry args={[2.35, 5]} />
        <meshPhysicalMaterial
          color="#4d7fe7"
          roughness={0.18}
          metalness={0.25}
          transmission={0.48}
          thickness={1.5}
          clearcoat={1}
          emissive="#10244d"
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh scale={2.8}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#76c8f4" wireframe transparent opacity={0.12 + activity * 0.2} />
      </mesh>
      <ParticleField contact />
      <pointLight color="#22D3EE" intensity={12 + activity * 10} position={[2, 2, 2]} />
    </group>
  );
}

function CameraPath() {
  const progress = useSiteStore((state) => state.scrollProgress);
  const { camera, size } = useThree();
  const path = useMemo(
    () =>
      new CatmullRomCurve3(
        [
          new Vector3(0, 0, 8),
          new Vector3(0, 0, 0),
          new Vector3(-0.7, 0.2, -15),
          new Vector3(0, 0, -30),
          new Vector3(0.6, -0.1, -45),
          new Vector3(0, 0, -62),
          new Vector3(-0.5, 0.15, -78),
          new Vector3(0, 0, -97),
        ],
        false,
        "catmullrom",
        0.4,
      ),
    [],
  );
  const position = useMemo(() => new Vector3(), []);
  const lookAt = useMemo(() => new Vector3(), []);
  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;
    camera.fov = size.width <= 680 ? 56 : size.width <= 1023 ? 48 : 42;
    camera.updateProjectionMatrix();
  }, [camera, size.width]);
  useFrame((_, delta) => {
    const t = Math.max(0, Math.min(1, progress));
    const pointer = useSiteStore.getState().pointer;
    const parallax = size.width <= 599 ? 0.045 : size.width <= 1023 ? 0.08 : 0.16;
    path.getPointAt(t, position);
    const ahead = path.getPointAt(Math.min(1, t + 0.015), lookAt);
    position.x += pointer.x * parallax;
    position.y += pointer.y * parallax * 0.75;
    camera.position.lerp(position, 1 - Math.exp(-delta * 3.8));
    camera.lookAt(ahead.x + pointer.x * parallax * 1.5, ahead.y + pointer.y * parallax, ahead.z);
  });
  return null;
}

export function ExperienceCanvas() {
  const tier = useSiteStore((state) => state.deviceTier);
  const theme = useSiteStore((state) => state.theme);
  const { size } = useThree();
  const simplified = size.width <= 1023;

  return (
    <>
      <color attach="background" args={["#05060A"]} />
      <ambientLight intensity={theme === "dark" ? 0.58 : 0.9} />
      <pointLight
        color={theme === "dark" ? "#3B82F6" : "#6b82db"}
        intensity={simplified ? 12 : 24}
        position={[2, 3, 4]}
      />
      {!simplified && <pointLight color="#8B5CF6" intensity={14} position={[-4, -1, -16]} />}
      <CameraPath />
      <HeroLaptop />
      <MernOrbit />
      <ParticleField />
      <AboutWorld />
      {tier !== "low" && !simplified && <SkillsWorld />}
      <ExperienceWorld />
      <ProjectsWorld />
      <ServicesWorld />
      <ContactWorld />
      {tier === "high" && !simplified ? (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.78} intensity={0.6} mipmapBlur />
          <ChromaticAberration offset={chromaticOffset} />
          <Vignette offset={0.24} darkness={0.42} />
          <Noise opacity={0.018} />
        </EffectComposer>
      ) : tier === "medium" && !simplified ? (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.9} intensity={0.25} mipmapBlur />
          <Vignette offset={0.3} darkness={0.32} />
        </EffectComposer>
      ) : null}
    </>
  );
}
