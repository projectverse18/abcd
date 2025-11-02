import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Floating Lotus Petals
function LotusPetal({ position, color }) {
  const meshRef = useRef();
  const randomOffset = useMemo(() => Math.random() * Math.PI * 2, []);
  const randomSpeed = useMemo(() => 0.5 + Math.random() * 0.5, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime() * randomSpeed;
    meshRef.current.position.y = position[1] + Math.sin(time + randomOffset) * 0.3;
    meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.2;
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.15, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

// Sacred Geometry - Torus (represents cycles and infinity)
function SacredTorus({ position }) {
  const meshRef = useRef();

  useFrame(() => {
    meshRef.current.rotation.x += 0.002;
    meshRef.current.rotation.y += 0.003;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[1.5, 0.05, 16, 100]} />
      <meshStandardMaterial
        color="#00FFC6"
        emissive="#00FFC6"
        emissiveIntensity={0.4}
        transparent
        opacity={0.6}
        wireframe
      />
    </mesh>
  );
}

// Mandala Rings
function MandalaRing({ radius, segments, position }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          0
        )
      );
    }
    return pts;
  }, [radius, segments]);

  const meshRef = useRef();

  useFrame(() => {
    meshRef.current.rotation.z += 0.005;
  });

  return (
    <group ref={meshRef} position={position}>
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1ED5A6" transparent opacity={0.4} />
      </line>
    </group>
  );
}

// Particle System - Ambient energy
function EnergyParticles() {
  const particlesRef = useRef();
  const particleCount = 100;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const positions = particlesRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3 + 1] += Math.sin(time + i) * 0.002;
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00FFC6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Main Spiritual Scene Component
export default function SpiritualScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#1ED5A6" />

      {/* Sacred Geometry */}
      <SacredTorus position={[0, 0, 0]} />
      
      {/* Mandala Rings */}
      <MandalaRing radius={2.5} segments={8} position={[0, 0, -2]} />
      <MandalaRing radius={3.5} segments={12} position={[0, 0, -2]} />
      
      {/* Floating Lotus Petals */}
      <LotusPetal position={[-3, 2, 1]} color="#00FFC6" />
      <LotusPetal position={[3, -1, 1]} color="#1ED5A6" />
      <LotusPetal position={[-2, -2, 2]} color="#A6FF00" />
      <LotusPetal position={[4, 1, -1]} color="#00FFC6" />
      <LotusPetal position={[-4, -1, 0]} color="#1ED5A6" />
      <LotusPetal position={[2, 3, -1]} color="#A6FF00" />
      <LotusPetal position={[-1, 4, 1]} color="#00FFC6" />
      <LotusPetal position={[1, -3, 2]} color="#1ED5A6" />
      
      {/* Energy Particles */}
      <EnergyParticles />
    </Canvas>
  );
}
