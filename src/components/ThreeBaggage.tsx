import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

interface SuitcaseProps {
  color: string;
  hasPreflightDamage: boolean;
  hasPostflightDamage: boolean;
  showPreflightMarker?: boolean;
  showPostflightMarker?: boolean;
  preflightDamageLocation?: { x: number; y: number; z: number };
  postflightDamageLocation?: { x: number; y: number; z: number };
}

const SuitcaseMesh: React.FC<SuitcaseProps & { rotate?: boolean }> = ({
  color,
  hasPreflightDamage,
  hasPostflightDamage,
  showPreflightMarker = true,
  showPostflightMarker = true,
  preflightDamageLocation,
  postflightDamageLocation,
  rotate = true
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // Animate rotation if requested
  useFrame((state) => {
    if (rotate && groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  // Material settings for fütüristik wireframe + transparent shell
  const suitcaseColor = color === 'Gece Mavisi' ? '#1e293b' : '#334155';

  return (
    <group ref={groupRef}>
      {/* Suitcase Main Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 1.8, 0.7]} />
        <meshStandardMaterial 
          color={suitcaseColor} 
          roughness={0.2} 
          metalness={0.8} 
          transparent={true} 
          opacity={0.4} 
        />
      </mesh>
      
      {/* Outer Wireframe for futuristic grid look */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.205, 1.805, 0.705]} />
        <meshBasicMaterial 
          color="#38bdf8" 
          wireframe={true} 
          transparent={true} 
          opacity={0.3} 
        />
      </mesh>

      {/* Suitcase Ribs (horizontal lines for realistic texture) */}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]}>
          <boxGeometry args={[1.22, 0.03, 0.72]} />
          <meshStandardMaterial color="#64748b" roughness={0.5} />
        </mesh>
      ))}

      {/* Suitcase Handle (Top) */}
      <group position={[0, 0.9, 0]}>
        {/* Left vertical bar */}
        <mesh position={[-0.2, 0.1, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} />
        </mesh>
        {/* Right vertical bar */}
        <mesh position={[0.2, 0.1, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} />
        </mesh>
        {/* Horizontal bar */}
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.44]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} />
        </mesh>
      </group>

      {/* Suitcase Wheels (Bottom) */}
      {[
        [-0.4, -0.95, -0.25],
        [0.4, -0.95, -0.25],
        [-0.4, -0.95, 0.25],
        [0.4, -0.95, 0.25]
      ].map((pos, idx) => (
        <group key={idx} position={pos as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Pre-flight Damage Marker (Yellow Glow for existing damage) */}
      {hasPreflightDamage && showPreflightMarker && preflightDamageLocation && (
        <mesh position={[preflightDamageLocation.x, preflightDamageLocation.y, preflightDamageLocation.z]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#f59e0b" transparent={true} opacity={0.8} />
          {/* Outer glowing ring */}
          <mesh>
            <sphereGeometry args={[0.22, 8, 8]} />
            <meshBasicMaterial color="#f59e0b" wireframe={true} transparent={true} opacity={0.3} />
          </mesh>
          <Html distanceFactor={3}>
            <div className="bg-amber-600/90 text-white text-[10px] px-2 py-0.5 rounded border border-amber-400 font-bold whitespace-nowrap shadow-lg">
              Check-in Hasarı (Kayıtlı)
            </div>
          </Html>
        </mesh>
      )}

      {/* Post-flight Damage Marker (Red Glow for new damage) */}
      {hasPostflightDamage && showPostflightMarker && postflightDamageLocation && (
        <mesh position={[postflightDamageLocation.x, postflightDamageLocation.y, postflightDamageLocation.z]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#ef4444" transparent={true} opacity={0.9} />
          {/* Outer glowing ring */}
          <mesh>
            <sphereGeometry args={[0.24, 8, 8]} />
            <meshBasicMaterial color="#ef4444" wireframe={true} transparent={true} opacity={0.3} />
          </mesh>
          <Html distanceFactor={3}>
            <div className="bg-red-600/95 text-white text-[10px] px-2 py-0.5 rounded border border-red-400 font-bold whitespace-nowrap animate-pulse shadow-lg">
              YENİ HASAR (Sistem Tespiti)
            </div>
          </Html>
        </mesh>
      )}
    </group>
  );
};

interface ThreeBaggageProps {
  color?: string;
  hasPreflightDamage?: boolean;
  hasPostflightDamage?: boolean;
  showPreflightMarker?: boolean;
  showPostflightMarker?: boolean;
  preflightDamageLocation?: { x: number; y: number; z: number };
  postflightDamageLocation?: { x: number; y: number; z: number };
  rotate?: boolean;
}

export const ThreeBaggage: React.FC<ThreeBaggageProps> = ({
  color = 'Gece Mavisi',
  hasPreflightDamage = false,
  hasPostflightDamage = false,
  showPreflightMarker = true,
  showPostflightMarker = true,
  preflightDamageLocation,
  postflightDamageLocation,
  rotate = true
}) => {
  return (
    <div className="w-full h-full relative" style={{ minHeight: '260px' }}>
      <Canvas 
        camera={{ position: [0, 0, 3.2], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        <spotLight position={[0, 5, 0]} intensity={0.8} />

        <SuitcaseMesh
          color={color}
          hasPreflightDamage={hasPreflightDamage}
          hasPostflightDamage={hasPostflightDamage}
          showPreflightMarker={showPreflightMarker}
          showPostflightMarker={showPostflightMarker}
          preflightDamageLocation={preflightDamageLocation}
          postflightDamageLocation={postflightDamageLocation}
          rotate={rotate}
        />

        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minDistance={1.8}
          maxDistance={6.0}
        />
      </Canvas>
    </div>
  );
};
