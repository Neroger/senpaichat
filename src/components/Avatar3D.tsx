// src/components/Avatar3D.tsx
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, useGLTF, Sphere, Box, Cylinder, Cone } from '@react-three/drei';
import * as THREE from 'three';
import { VRM, VRMLoaderPlugin } from '@pixiv/three-vrm';
// @ts-ignore
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

// VRM Model Component
function VRMModel({ url, animation }: { url: string; animation?: string }) {
  const [vrm, setVrm] = useState<VRM | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);

  useEffect(() => {
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    loader.load(
      url,
      (gltf) => {
        const vrmData = gltf.userData.vrm as VRM;
        setVrm(vrmData);
        
        // Model yüklendikten sonra pozisyonu ayarla
        if (vrmData && vrmData.scene) {
          // Modeli biraz aşağı indir
          vrmData.scene.position.y = -0.5;
          
          // Başlangıç pozu - kolları indir
          if (vrmData.humanoid) {
            // Kolları indir
            const leftUpperArm = vrmData.humanoid.getBoneNode('leftUpperArm');
            const rightUpperArm = vrmData.humanoid.getBoneNode('rightUpperArm');
            
            if (leftUpperArm) leftUpperArm.rotation.z = 0.3;
            if (rightUpperArm) rightUpperArm.rotation.z = -0.3;
          }
        }
        
        // Basit animasyonlar
        if (vrmData) {
          // Göz kırpma
          setInterval(() => {
            if (vrmData.expressionManager) {
              vrmData.expressionManager.setValue('blink', 1);
              setTimeout(() => {
                vrmData.expressionManager?.setValue('blink', 0);
              }, 100);
            }
          }, 3000);
        }
      },
      (progress) => {
        console.log('Loading progress:', (progress.loaded / progress.total) * 100, '%');
      },
      (error) => {
        console.error('Error loading VRM:', error);
      }
    );
  }, [url]);

  useFrame((state, delta) => {
    if (vrm) {
      vrm.update(delta);
      
      // Nefes alma animasyonu
      const time = state.clock.getElapsedTime();
      if (vrm.scene) {
        vrm.scene.position.y = -0.5 + Math.sin(time * 2) * 0.02;
      }
      
      // Hafif sallanma
      if (vrm.humanoid) {
        const head = vrm.humanoid.getBoneNode('head');
        if (head) {
          head.rotation.x = Math.sin(time * 1.5) * 0.05;
          head.rotation.y = Math.sin(time) * 0.05;
        }
      }
    }
  });

  return vrm ? <primitive object={vrm.scene} /> : null;
}

// Her karakter tipi için özel avatar
interface AnimeAvatarProps {
  characterType: 'genki' | 'tsundere' | 'kuudere' | 'dandere' | 'sensei';
}

function AnimeAvatar({ characterType }: AnimeAvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const hairRef = useRef<THREE.Mesh>(null);

  // Karakter tipine göre renkler
  const colorSchemes = {
    genki: {
      hair: '#FF69B4', // Pembe
      eyes: '#FF1493',
      skin: '#FDBCB4',
      outfit: '#FFB6C1'
    },
    tsundere: {
      hair: '#87CEEB', // Açık mavi
      eyes: '#4169E1',
      skin: '#FDBCB4',
      outfit: '#00CED1'
    },
    kuudere: {
      hair: '#9370DB', // Mor
      eyes: '#8A2BE2',
      skin: '#FDBCB4',
      outfit: '#6495ED'
    },
    dandere: {
      hair: '#DDA0DD', // Açık mor
      eyes: '#BA55D3',
      skin: '#FDBCB4',
      outfit: '#FFB6C1'
    },
    sensei: {
      hair: '#2F4F4F', // Koyu gri
      eyes: '#696969',
      skin: '#FDBCB4',
      outfit: '#191970'
    }
  };

  const colors = colorSchemes[characterType];

  useFrame((state) => {
    if (groupRef.current) {
      // Hafif sallanma
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
      
      // Nefes alma
      if (headRef.current) {
        headRef.current.position.y = 1.5 + Math.sin(state.clock.getElapsedTime() * 2) * 0.02;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Kafa */}
      <mesh ref={headRef} position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color={colors.skin} />
      </mesh>
      
      {/* Saçlar - Anime tarzı */}
      <group ref={hairRef}>
        {/* Ana saç */}
        <mesh position={[0, 1.8, 0]}>
          <sphereGeometry args={[0.45, 32, 32]} />
          <meshStandardMaterial color={colors.hair} />
        </mesh>
        
        {/* Saç detayları */}
        {characterType === 'genki' && (
          <>
            {/* İki yandan sarkan at kuyruğu */}
            <mesh position={[-0.4, 1.5, 0]} rotation={[0, 0, -0.5]}>
              <coneGeometry args={[0.15, 0.6, 8]} />
              <meshStandardMaterial color={colors.hair} />
            </mesh>
            <mesh position={[0.4, 1.5, 0]} rotation={[0, 0, 0.5]}>
              <coneGeometry args={[0.15, 0.6, 8]} />
              <meshStandardMaterial color={colors.hair} />
            </mesh>
          </>
        )}
        
        {characterType === 'tsundere' && (
          <>
            {/* Kısa düz saç */}
            <mesh position={[0, 1.7, -0.1]}>
              <boxGeometry args={[0.8, 0.4, 0.3]} />
              <meshStandardMaterial color={colors.hair} />
            </mesh>
          </>
        )}
        
        {characterType === 'dandere' && (
          <>
            {/* Uzun düz saç */}
            <mesh position={[0, 1.2, -0.1]}>
              <cylinderGeometry args={[0.35, 0.4, 1.2, 8]} />
              <meshStandardMaterial color={colors.hair} />
            </mesh>
          </>
        )}
      </group>
      
      {/* Gözler - Anime tarzı büyük gözler */}
      <group>
        {/* Sol göz */}
        <mesh position={[-0.12, 1.5, 0.35]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color={colors.eyes} />
        </mesh>
        <mesh position={[-0.12, 1.5, 0.37]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh position={[-0.1, 1.52, 0.38]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        
        {/* Sağ göz */}
        <mesh position={[0.12, 1.5, 0.35]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color={colors.eyes} />
        </mesh>
        <mesh position={[0.12, 1.5, 0.37]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh position={[0.1, 1.52, 0.38]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      </group>
      
      {/* Ağız */}
      {characterType === 'genki' && (
        <mesh position={[0, 1.35, 0.38]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.05, 0.01, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#FF69B4" />
        </mesh>
      )}
      
      {/* Vücut */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.3, 1.5, 8]} />
        <meshStandardMaterial color={colors.outfit} />
      </mesh>
      
      {/* Kollar */}
      <mesh position={[-0.35, 0.8, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 8]} />
        <meshStandardMaterial color={colors.skin} />
      </mesh>
      <mesh position={[0.35, 0.8, 0]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 8]} />
        <meshStandardMaterial color={colors.skin} />
      </mesh>
      
      {/* Eller */}
      <mesh position={[-0.5, 0.5, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={colors.skin} />
      </mesh>
      <mesh position={[0.5, 0.5, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={colors.skin} />
      </mesh>
    </group>
  );
}

// Ana Avatar Component
interface Avatar3DProps {
  modelUrl?: string;
  fallback?: boolean;
  width?: number;
  height?: number;
  characterType?: 'genki' | 'tsundere' | 'kuudere' | 'dandere' | 'sensei';
}

const Avatar3D: React.FC<Avatar3DProps> = ({ 
  modelUrl, 
  fallback = true,
  width = 300,
  height = 400,
  characterType = 'genki'
}) => {
  return (
    <div style={{ width, height }}>
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[1, 1, 1]} intensity={0.8} />
        <directionalLight position={[-1, 1, -1]} intensity={0.4} />
        
        {modelUrl && !fallback ? (
          <VRMModel url={modelUrl} />
        ) : (
          <AnimeAvatar characterType={characterType} />
        )}
        
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
};

export default Avatar3D;