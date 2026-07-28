import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const editorLines = [
  [{ color: '#c792ea', width: 0.36 }, { color: '#73fbd3', width: 0.62 }, { color: '#f7f4ee', width: 0.42 }],
  [{ color: '#8ab4ff', width: 0.24 }, { color: '#f7f4ee', width: 0.74 }, { color: '#ffb09e', width: 0.34 }],
  [{ color: '#73fbd3', width: 0.5 }, { color: '#f7f4ee', width: 0.88 }],
  [{ color: '#c792ea', width: 0.3 }, { color: '#8ab4ff', width: 0.52 }, { color: '#f7f4ee', width: 0.38 }],
  [{ color: '#ffb09e', width: 0.48 }, { color: '#73fbd3', width: 0.66 }],
  [{ color: '#8ab4ff', width: 0.3 }, { color: '#f7f4ee', width: 0.92 }, { color: '#73fbd3', width: 0.24 }],
];

function CodeScreen() {
  return (
    <group position={[0, 1.18, 0.74]} rotation={[-0.17, 0, 0]}>
      <RoundedBox args={[3.72, 2.35, 0.12]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#11161c" metalness={0.72} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.069]}>
        <planeGeometry args={[3.48, 2.1]} />
        <meshBasicMaterial color="#07131a" />
      </mesh>
      <mesh position={[0, 0.78, 0.075]}>
        <planeGeometry args={[3.48, 0.28]} />
        <meshBasicMaterial color="#10242a" />
      </mesh>
      <mesh position={[-1.25, -0.15, 0.08]}>
        <planeGeometry args={[0.46, 1.5]} />
        <meshBasicMaterial color="#0b1e26" />
      </mesh>
      {['#ff7a66', '#f6c45a', '#73fbd3'].map((color, index) => (
        <mesh key={color} position={[-1.48 + index * 0.17, 0.78, 0.08]}>
          <circleGeometry args={[0.055, 20]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      {[0.37, 0.13, -0.11].map((y, index) => (
        <mesh key={y} position={[-1.28, y, 0.085]}>
          <planeGeometry args={[0.24, 0.05]} />
          <meshBasicMaterial color={index === 0 ? '#73fbd3' : '#6d8b93'} transparent opacity={index === 0 ? 0.9 : 0.5} />
        </mesh>
      ))}
      {editorLines.map((segments, lineIndex) => {
        let x = -0.88;
        return segments.map((segment, segmentIndex) => {
          const position = x + segment.width / 2;
          x += segment.width + 0.07;
          return <mesh key={`${lineIndex}-${segmentIndex}`} position={[position, 0.4 - lineIndex * 0.25, 0.085]}>
            <planeGeometry args={[segment.width, 0.052]} />
            <meshBasicMaterial color={segment.color} transparent opacity={0.88} />
          </mesh>;
        });
      })}
      {editorLines.map((_, index) => (
        <mesh key={`number-${index}`} position={[-0.98, 0.4 - index * 0.25, 0.085]}>
          <planeGeometry args={[0.07, 0.035]} />
          <meshBasicMaterial color="#59727b" transparent opacity={0.62} />
        </mesh>
      ))}
      <mesh position={[0.96, -0.72, 0.085]}>
        <planeGeometry args={[1.55, 0.06]} />
        <meshBasicMaterial color="#102e32" />
      </mesh>
      <mesh position={[0.47, -0.72, 0.09]}>
        <planeGeometry args={[0.38, 0.06]} />
        <meshBasicMaterial color="#73fbd3" />
      </mesh>
    </group>
  );
}

function Laptop() {
  return (
    <group rotation={[-0.13, -0.23, 0]}>
      <RoundedBox args={[3.9, 0.16, 2.55]} radius={0.12} smoothness={5} position={[0, -0.04, 0]}>
        <meshStandardMaterial color="#1c252c" metalness={0.8} roughness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.055, 0.13]}>
        <boxGeometry args={[3.3, 0.025, 1.55]} />
        <meshStandardMaterial color="#070b0f" roughness={0.42} />
      </mesh>
      {Array.from({ length: 5 }, (_, row) => Array.from({ length: 10 }, (_, column) => (
        <mesh key={`${row}-${column}`} position={[-1.36 + column * 0.3, 0.08, -0.45 + row * 0.22]}>
          <boxGeometry args={[0.2, 0.025, 0.13]} />
          <meshStandardMaterial color="#28353b" emissive="#0b1618" emissiveIntensity={0.25} />
        </mesh>
      )))}
      <RoundedBox args={[0.82, 0.028, 0.5]} radius={0.06} smoothness={3} position={[0, 0.085, 0.75]}>
        <meshStandardMaterial color="#6d777d" metalness={0.8} roughness={0.25} />
      </RoundedBox>
      <CodeScreen />
    </group>
  );
}

function DeskDetails() {
  return (
    <group>
      <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.16}>
        <group position={[-2.72, -0.16, 0.46]} rotation={[0.08, 0.25, -0.08]}>
          <mesh><cylinderGeometry args={[0.34, 0.31, 0.62, 28]} /><meshStandardMaterial color="#e9e5dc" roughness={0.4} /></mesh>
          <mesh position={[0, 0.33, 0]}><torusGeometry args={[0.23, 0.04, 10, 26]} /><meshStandardMaterial color="#73fbd3" emissive="#73fbd3" emissiveIntensity={0.15} /></mesh>
          <mesh position={[0, 0.35, 0]}><circleGeometry args={[0.21, 24]} /><meshStandardMaterial color="#331c13" roughness={0.35} /></mesh>
        </group>
      </Float>
      <RoundedBox args={[0.56, 0.08, 0.92]} radius={0.14} smoothness={4} position={[2.45, -0.1, 0.47]} rotation={[0, -0.18, 0]}>
        <meshStandardMaterial color="#2b343a" metalness={0.6} roughness={0.28} />
      </RoundedBox>
      <group position={[2.2, 0.1, -0.95]} rotation={[0.03, -0.35, 0]}>
        <RoundedBox args={[0.76, 1.42, 0.1]} radius={0.12} smoothness={4}><meshStandardMaterial color="#243139" metalness={0.7} roughness={0.25} /></RoundedBox>
        <mesh position={[0, 0, 0.06]}><planeGeometry args={[0.64, 1.26]} /><meshBasicMaterial color="#0a1c25" /></mesh>
      </group>
      <group position={[-2.08, 0.18, -1.28]} rotation={[-0.03, 0.38, 0.04]}>
        <RoundedBox args={[1.35, 0.9, 0.08]} radius={0.08} smoothness={3}><meshStandardMaterial color="#18242a" metalness={0.62} roughness={0.26} /></RoundedBox>
        <mesh position={[0, 0, 0.05]}><planeGeometry args={[1.18, 0.72]} /><meshBasicMaterial color="#07100e" /></mesh>
        {[0.2, 0.62, 0.4].map((width, index) => <mesh key={width} position={[-0.42 + width / 2, 0.17 - index * 0.19, 0.058]}><planeGeometry args={[width, 0.035]} /><meshBasicMaterial color={index === 1 ? '#73fbd3' : '#d9f8ee'} transparent opacity={0.75} /></mesh>)}
      </group>
      <mesh position={[-2.35, 1.25, -0.8]} rotation={[0.28, 0.25, 0.08]}>
        <planeGeometry args={[0.72, 0.72]} /><meshBasicMaterial color="#f7f4ee" transparent opacity={0.9} />
      </mesh>
      <mesh position={[-2.35, 1.25, -0.78]} rotation={[0.28, 0.25, 0.08]}>
        <circleGeometry args={[0.2, 6]} /><meshBasicMaterial color="#111923" />
      </mesh>
    </group>
  );
}

function CodeParticles() {
  const points = useRef();
  const [positions] = useState(() => {
    const values = new Float32Array(84 * 3);
    for (let i = 0; i < values.length; i += 3) {
      values[i] = (Math.random() - 0.5) * 8;
      values[i + 1] = (Math.random() - 0.5) * 4.8;
      values[i + 2] = (Math.random() - 0.5) * 3.5;
    }
    return values;
  });
  useFrame(({ clock, pointer }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.025 + pointer.x * 0.1;
    points.current.rotation.x = pointer.y * 0.04;
  });
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} /></bufferGeometry><pointsMaterial color="#73fbd3" size={0.035} sizeAttenuation transparent opacity={0.72} /></points>;
}

function Workspace() {
  const rig = useRef();
  useFrame(({ clock, pointer }) => {
    if (!rig.current) return;
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointer.x * 0.22, 0.035);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -pointer.y * 0.12, 0.035);
    rig.current.position.y = Math.sin(clock.elapsedTime * 1.15) * 0.09;
  });
  return <group ref={rig}><Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.12}><Laptop /></Float><DeskDetails /><CodeParticles /><mesh position={[-3.3, 1.7, -1.5]}><sphereGeometry args={[0.32, 24, 24]} /><meshStandardMaterial color="#73fbd3" emissive="#73fbd3" emissiveIntensity={1.5} transparent opacity={0.38} /></mesh><mesh position={[3.1, 1.15, -1.9]}><sphereGeometry args={[0.22, 20, 20]} /><meshStandardMaterial color="#ffb09e" emissive="#ff7a66" emissiveIntensity={1.3} transparent opacity={0.38} /></mesh></group>;
}

function LoadingFallback() {
  return <div className="workspace-fallback" aria-hidden="true"><span>&lt;/&gt;</span></div>;
}

export default function Scene() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  if (!enabled) return <LoadingFallback />;
  return (
    <div className="workspace-scene" aria-label="Interactive 3D developer workspace">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.15, 7.2], fov: 39 }} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}>
          <ambientLight intensity={0.72} />
          <pointLight color="#73fbd3" intensity={16} position={[-4, 4, 4]} distance={10} />
          <pointLight color="#ffb09e" intensity={9} position={[4, 1, 3]} distance={8} />
          <Workspace />
          <ContactShadows position={[0, -1.2, 0]} opacity={0.34} scale={9} blur={2.6} far={3.4} color="#73fbd3" />
        </Canvas>
      </Suspense>
    </div>
  );
}
