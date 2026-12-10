import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

interface NodeSpec {
  position: [number, number, number];
  color: string;
  size: number;
}

const ORBITING_NODES: NodeSpec[] = [
  { position: [1.85, 0.72, 0.35], color: '#38BDF8', size: 0.13 },
  { position: [-1.72, 0.85, -0.45], color: '#8B5CF6', size: 0.14 },
  { position: [1.35, -1.25, -0.55], color: '#22D3EE', size: 0.12 },
  { position: [-1.45, -1.05, 0.72], color: '#38BDF8', size: 0.12 },
  { position: [0.1, 1.85, -0.35], color: '#8B5CF6', size: 0.11 },
  { position: [-0.25, -1.78, 0.25], color: '#22D3EE', size: 0.11 },
];

const ParticleField = () => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + ((i * 37) % 100) / 38;
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#38BDF8"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
};

const DigitalCore = () => {
  const groupRef = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.32;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.05
      );
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += delta * 0.22;
      outerShellRef.current.rotation.x += delta * 0.1;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.35;
      innerCoreRef.current.rotation.z += delta * 0.18;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.2;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
        {/* Inner glowing core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#1D4ED8"
            emissiveIntensity={0.65}
            metalness={0.5}
            roughness={0.22}
          />
        </mesh>

        {/* Outer geometric wireframe shell */}
        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#4C1D95"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
          <torusGeometry args={[1.68, 0.015, 16, 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.6}
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.4, -0.45, 0.2]}>
          <torusGeometry args={[2.02, 0.012, 16, 96]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.55}
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* Connected Nodes + Signal Lines */}
        {ORBITING_NODES.map((node, idx) => (
          <group key={idx}>
            <Line
              points={[[0, 0, 0], node.position]}
              color={node.color}
              lineWidth={1}
              transparent
              opacity={0.32}
            />
            <mesh position={node.position}>
              <sphereGeometry args={[node.size, 20, 20]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={0.75}
                roughness={0.2}
                metalness={0.4}
              />
            </mesh>
          </group>
        ))}
      </Float>

      <ParticleField />
    </group>
  );
};

const HeroCanvas3D = () => {
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B1020]/55 backdrop-blur-md sm:h-[460px]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-violet-500/10" />

      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={1.35} color="#38BDF8" />
        <pointLight position={[-4, -3, -2]} intensity={1.1} color="#8B5CF6" />
        <pointLight position={[0, 3, 2]} intensity={0.8} color="#22D3EE" />
        <DigitalCore />
      </Canvas>

      {/* Subtle HUD Overlay */}
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-slate-800 bg-[#070910]/85 px-3 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        INTELLIGENCE CORE • 3D
      </div>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="rounded-lg border border-slate-800/90 bg-[#070910]/85 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
          AI/ML • LLM Orchestration • Backends
        </span>
        <span className="hidden rounded-lg border border-slate-800/90 bg-[#070910]/85 px-2.5 py-1 font-mono text-[10px] text-slate-400 backdrop-blur-md sm:inline-block">
          Move pointer to interact
        </span>
      </div>
    </div>
  );
};

export default HeroCanvas3D;
