import React, {Component, useEffect, useMemo, useRef, useState} from 'react';
import {Canvas, useFrame, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import type {ThemeMode} from '@/src/hooks/useTheme';
import {HeroSceneFallback} from './HeroSceneFallback';

interface HeroSceneProps {
  theme: ThemeMode;
}

// Pre-allocated scratch helpers to avoid per-frame GC
const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') || canvas.getContext('webgl');
    const supported = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return supported;
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<
  {fallback: React.ReactNode; children: React.ReactNode},
  {hasError: boolean}
> {
  constructor(props: {fallback: React.ReactNode; children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError() {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StudioEnvironment() {
  const {gl, scene} = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

interface KineticCoreProps {
  theme: ThemeMode;
  isMobile: boolean;
  isSoftwareGl: boolean;
  pointerRef: React.MutableRefObject<{x: number; y: number}>;
}

function KineticCore({
  theme,
  isMobile,
  isSoftwareGl,
  pointerRef,
}: KineticCoreProps) {
  const isDark = theme === 'dark';
  const rootRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const violetRingRef = useRef<THREE.Group>(null);
  const blueRingRef = useRef<THREE.Group>(null);
  const bracketRingRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const particleCount = isMobile ? 42 : 76;

  const {
    outerCageEdges,
    particleSeeds,
    collarAngles,
  } = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.18, 0);
    const edges = new THREE.EdgesGeometry(ico);
    ico.dispose();

    const seeds = Array.from({length: 76}, (_, i) => {
      const golden = Math.PI * (3 - Math.sqrt(5));
      const y = 1 - (i / 75) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const r = 2.05 + (i % 5) * 0.28;
      return {
        x: Math.cos(theta) * radiusAtY * r,
        y: y * r * 0.85,
        z: Math.sin(theta) * radiusAtY * r,
        speed: 0.14 + (i % 7) * 0.035,
        phase: i * 0.72,
        scale: 0.026 + (i % 4) * 0.011,
        isBlue: i % 2 === 0,
      };
    });

    const angles = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];

    return {
      outerCageEdges: edges,
      particleSeeds: seeds,
      collarAngles: angles,
    };
  }, []);

  useEffect(() => {
    return () => {
      outerCageEdges.dispose();
    };
  }, [outerCageEdges]);

  useEffect(() => {
    const inst = particlesRef.current;
    if (!inst) return;
    for (let i = 0; i < particleCount; i++) {
      const seed = particleSeeds[i];
      if (seed.isBlue) {
        _targetColor.set(isDark ? '#60A5FA' : '#2563EB');
      } else {
        _targetColor.set(isDark ? '#A78BFA' : '#6D28D9');
      }
      inst.setColorAt(i, _targetColor);
    }
    if (inst.instanceColor) {
      inst.instanceColor.needsUpdate = true;
    }
  }, [isDark, particleCount, particleSeeds]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.48 + Math.sin(t * 0.22) * 0.08;
      const targetRotX = pointerRef.current.y * 0.34 + Math.cos(t * 0.18) * 0.06;
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        3.2,
        delta,
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        3.2,
        delta,
      );
      rootRef.current.position.y = Math.sin(t * 0.8) * 0.1;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = t * 0.28;
      innerCoreRef.current.rotation.x = t * 0.16;
    }

    if (shellRef.current) {
      shellRef.current.rotation.y = -t * 0.14;
      shellRef.current.rotation.z = t * 0.08;
    }

    if (violetRingRef.current) {
      violetRingRef.current.rotation.z = t * 0.22;
      violetRingRef.current.rotation.x = 0.58 + Math.sin(t * 0.35) * 0.08;
    }

    if (blueRingRef.current) {
      blueRingRef.current.rotation.z = -t * 0.18;
      blueRingRef.current.rotation.y = -0.45 + Math.cos(t * 0.28) * 0.1;
    }

    if (bracketRingRef.current) {
      bracketRingRef.current.rotation.y = t * 0.11;
    }

    const inst = particlesRef.current;
    if (inst) {
      for (let i = 0; i < particleCount; i++) {
        const s = particleSeeds[i];
        const angle = t * s.speed + s.phase;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const px = s.x * cosA - s.z * sinA;
        const pz = s.x * sinA + s.z * cosA;
        const py = s.y + Math.sin(t * 0.9 + s.phase) * 0.12;
        const pulse = 1 + Math.sin(t * 1.4 + s.phase) * 0.18;

        _dummy.position.set(px, py, pz);
        _dummy.rotation.set(angle * 0.5, angle * 0.3, 0);
        _dummy.scale.setScalar(s.scale * pulse);
        _dummy.updateMatrix();
        inst.setMatrixAt(i, _dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  });

  const frameMetal = isDark ? '#1F2233' : '#32384F';
  const violetAccent = isDark ? '#8B5CF6' : '#6D28D9';
  const blueAccent = isDark ? '#3B82F6' : '#2563EB';
  const edgeTint = isDark ? '#A78BFA' : '#5B21B6';

  return (
    <group ref={rootRef} scale={isMobile ? 0.86 : 1}>
      {/* 1. Primary nucleus — dark anodized chamfered octahedron */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color={isDark ? '#191829' : '#282640'}
          metalness={0.92}
          roughness={0.18}
          emissive={violetAccent}
          emissiveIntensity={isDark ? 0.35 : 0.14}
        />
      </mesh>

      {/* 2. Transmissive refractive inner prism shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.16, 0]} />
        <meshPhysicalMaterial
          color={isDark ? '#A78BFA' : '#7C3AED'}
          metalness={0.1}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          ior={1.55}
          thickness={1.4}
          transmission={isSoftwareGl ? 0 : 0.72}
          transparent
          opacity={isSoftwareGl ? (isDark ? 0.3 : 0.24) : 1}
          depthWrite={false}
          flatShading
        />
      </mesh>

      {/* 3. Architectural wireframe lattice cage */}
      <lineSegments geometry={outerCageEdges}>
        <lineBasicMaterial
          color={edgeTint}
          transparent
          opacity={isDark ? 0.62 : 0.45}
        />
      </lineSegments>

      {/* 4. Secondary horizontal titanium stabilizer ring + machined pins */}
      <group ref={bracketRingRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.46, 0.028, 12, 64]} />
          <meshStandardMaterial
            color={frameMetal}
            metalness={0.92}
            roughness={0.28}
          />
        </mesh>
        {collarAngles.map((angle, idx) => (
          <mesh
            key={`collar-${idx}`}
            position={[Math.cos(angle) * 1.46, 0, Math.sin(angle) * 1.46]}
            rotation={[0, -angle, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.062, 0.062, 0.12, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? violetAccent : blueAccent}
              metalness={0.85}
              roughness={0.24}
              emissive={idx % 2 === 0 ? violetAccent : blueAccent}
              emissiveIntensity={isDark ? 0.45 : 0.15}
            />
          </mesh>
        ))}
      </group>

      {/* 5. Concentric electric-violet gimbal ring + beacon node */}
      <group ref={violetRingRef} rotation={[0.58, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.76, 0.022, 12, 80]} />
          <meshStandardMaterial
            color={violetAccent}
            metalness={0.88}
            roughness={0.2}
            emissive={violetAccent}
            emissiveIntensity={isDark ? 0.65 : 0.2}
          />
        </mesh>
        <mesh position={[1.76, 0, 0]}>
          <octahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial
            color="#E9D5FF"
            metalness={0.4}
            roughness={0.18}
            emissive={violetAccent}
            emissiveIntensity={isDark ? 1.2 : 0.45}
          />
        </mesh>
      </group>

      {/* 6. Counter-rotating electric-blue orbital ring + dual relay nodes */}
      <group ref={blueRingRef} rotation={[-0.65, -0.45, 0.35]}>
        <mesh>
          <torusGeometry args={[2.06, 0.017, 10, 88]} />
          <meshStandardMaterial
            color={blueAccent}
            metalness={0.88}
            roughness={0.22}
            emissive={blueAccent}
            emissiveIntensity={isDark ? 0.58 : 0.18}
          />
        </mesh>
        <mesh position={[-2.06, 0, 0]}>
          <sphereGeometry args={[0.072, 16, 16]} />
          <meshStandardMaterial
            color="#DBEAFE"
            metalness={0.3}
            roughness={0.15}
            emissive={blueAccent}
            emissiveIntensity={isDark ? 1.15 : 0.4}
          />
        </mesh>
        <mesh position={[2.06, 0, 0]}>
          <sphereGeometry args={[0.048, 12, 12]} />
          <meshStandardMaterial
            color="#DBEAFE"
            metalness={0.35}
            roughness={0.2}
            emissive={violetAccent}
            emissiveIntensity={isDark ? 0.9 : 0.3}
          />
        </mesh>
      </group>

      {/* 7. Instanced orbital data nodes (single draw call) */}
      <instancedMesh
        ref={particlesRef}
        args={[undefined, undefined, particleCount]}
        frustumCulled={false}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#FFFFFF"
          metalness={0.5}
          roughness={0.3}
          emissive={isDark ? '#7C3AED' : '#4338CA'}
          emissiveIntensity={isDark ? 0.5 : 0.12}
        />
      </instancedMesh>
    </group>
  );
}

export default function HeroScene({theme}: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({x: 0, y: 0});
  const [canRender3D, setCanRender3D] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isSoftwareGl, setIsSoftwareGl] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const supported = hasWebGLSupport();
    const softGl = supported ? detectSoftwareWebGL() : true;
    const narrow = window.innerWidth < 768;

    setIsMobile(narrow);
    setIsSoftwareGl(softGl);
    setCanRender3D(supported && !reducedMotion);

    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', onResize, {passive: true});
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {threshold: 0.05},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', handleMove, {passive: true});
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const isDark = theme === 'dark';

  if (!canRender3D || contextLost) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <HeroSceneFallback theme={theme} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <SceneErrorBoundary fallback={<HeroSceneFallback theme={theme} />}>
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          dpr={isSoftwareGl ? 1 : [1, isMobile ? 1.5 : 2]}
          camera={{position: [0, 0.15, 6.2], fov: 42, near: 0.1, far: 40}}
          gl={{
            antialias: !isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({gl}) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            const canvas = gl.domElement;
            const onLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const onRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener('webglcontextlost', onLost, false);
            canvas.addEventListener('webglcontextrestored', onRestored, false);
          }}
          className="h-full w-full"
        >
          <StudioEnvironment />
          <hemisphereLight
            args={[
              isDark ? '#C4B5FD' : '#EEF2FF',
              isDark ? '#1E1B4B' : '#CBD5E1',
              isDark ? 0.65 : 0.9,
            ]}
          />
          <directionalLight
            position={[5, 6, 5]}
            intensity={isDark ? 1.6 : 1.8}
            color="#FFF7ED"
          />
          <directionalLight
            position={[-5, 2, -4]}
            intensity={isDark ? 1.45 : 0.85}
            color={isDark ? '#8B5CF6' : '#6D28D9'}
          />
          <directionalLight
            position={[3, -4, -3]}
            intensity={isDark ? 1.1 : 0.6}
            color={isDark ? '#3B82F6' : '#2563EB'}
          />
          <KineticCore
            theme={theme}
            isMobile={isMobile}
            isSoftwareGl={isSoftwareGl}
            pointerRef={pointerRef}
          />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
