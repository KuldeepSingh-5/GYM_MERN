import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function Dumbbell() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.35;
    const mx = state.pointer.x * 0.3;
    const my = state.pointer.y * 0.2;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, my, 0.05);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, mx, 0.05);
  });

  const bar = (
    <mesh castShadow position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.09, 0.09, 2.2, 24]} />
      <meshStandardMaterial color="#c4c7cf" metalness={1} roughness={0.25} />
    </mesh>
  );

  // Weight plates builder
  const plates = useMemo(() => {
    const items: { x: number; r: number; t: number; color: string }[] = [];
    const config = [
      { x: -0.95, r: 0.55, t: 0.22, color: '#1f2024' },
      { x: -0.78, r: 0.7, t: 0.28, color: '#2a2c31' },
      { x: -0.62, r: 0.5, t: 0.18, color: '#f97316' },
      { x: 0.95, r: 0.55, t: 0.22, color: '#1f2024' },
      { x: 0.78, r: 0.7, t: 0.28, color: '#2a2c31' },
      { x: 0.62, r: 0.5, t: 0.18, color: '#f97316' },
    ];
    config.forEach((c) => items.push(c));
    return items;
  }, []);

  return (
    <group ref={group} rotation={[0.3, 0.4, 0]}>
      {bar}
      {plates.map((p, i) => (
        <mesh key={i} castShadow position={[p.x, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[p.r, p.r, p.t, 48]} />
          <meshStandardMaterial
            color={p.color}
            metalness={p.color === '#f97316' ? 0.4 : 0.8}
            roughness={p.color === '#f97316' ? 0.5 : 0.35}
          />
        </mesh>
      ))}
      {/* End caps */}
      <mesh position={[-1.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.08, 24]} />
        <meshStandardMaterial color="#5a5d66" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[1.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.08, 24]} />
        <meshStandardMaterial color="#5a5d66" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0" style={{ pointerEvents: 'none' }}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.6, 5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <spotLight position={[5, 8, 5]} angle={0.4} penumbra={1} intensity={2.2} castShadow color="#f97316" />
        <spotLight position={[-6, 4, -3]} angle={0.5} penumbra={1} intensity={1.2} color="#3b82f6" />
        <Suspense fallback={null}>
          <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
            <Dumbbell />
          </Float>
          <Environment preset="warehouse" />
          <ContactShadows position={[0, -1.4, 0]} opacity={0.5} scale={9} blur={2.4} far={4} color="#000000" />
        </Suspense>
      </Canvas>
    </div>
  );
}
