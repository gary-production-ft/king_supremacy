import { Environment, Lightformer } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef, type ReactElement } from 'react';
import * as THREE from 'three';

interface CrownMeshProps {
  readonly isActive: boolean;
}

const SPIRE_ANGLES = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5);

/**
 * Procedural architectural silver crown stand-in (~1,100 triangles).
 * Zero per-frame allocations; geometries & materials are disposed on unmount.
 */
function SilverCrownModel({ isActive }: CrownMeshProps): ReactElement {
  const groupRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.DirectionalLight>(null);
  const { camera } = useThree();

  const silverMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#BFC1C5',
        metalness: 0.92,
        roughness: 0.22,
      }),
    [],
  );

  const crimsonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#9E2028',
        metalness: 0.45,
        roughness: 0.35,
      }),
    [],
  );

  const geometries = useMemo(() => {
    const baseBand = new THREE.CylinderGeometry(1.08, 1.12, 0.26, 48, 1, true);
    const rimTorus = new THREE.TorusGeometry(1.1, 0.045, 12, 48);
    const spire = new THREE.ConeGeometry(0.11, 0.56, 4);
    const crestGem = new THREE.OctahedronGeometry(0.055, 0);
    return { baseBand, rimTorus, spire, crestGem };
  }, []);

  // Dispose geometries and materials on unmount
  useEffect(() => {
    return () => {
      silverMaterial.dispose();
      crimsonMaterial.dispose();
      geometries.baseBand.dispose();
      geometries.rimTorus.dispose();
      geometries.spire.dispose();
      geometries.crestGem.dispose();
    };
  }, [crimsonMaterial, geometries, silverMaterial]);

  // GSAP intro sequence: fade/scale in -> light sweep -> camera approach
  useEffect(() => {
    const group = groupRef.current;
    const light = sweepLightRef.current;
    if (!group || !light) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        group.scale,
        { x: 0.86, y: 0.86, z: 0.86 },
        { x: 1, y: 1, z: 1, duration: 1.4, ease: 'power3.out' },
      );

      gsap.fromTo(
        light.position,
        { x: -4.5, y: 2.5, z: 3 },
        { x: 4.5, y: 3.2, z: 3.5, duration: 2.2, ease: 'power2.inOut' },
      );

      gsap.fromTo(
        camera.position,
        { z: 4.6, y: 0.7 },
        { z: 3.7, y: 0.52, duration: 1.8, ease: 'power2.out' },
      );
    });

    return () => {
      ctx.revert();
    };
  }, [camera]);

  useFrame((_state, delta) => {
    if (!isActive || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <>
      <ambientLight intensity={0.22} color="#F2F0EC" />
      <directionalLight
        ref={sweepLightRef}
        position={[-4, 2.8, 3]}
        intensity={2.4}
        color="#F2F0EC"
      />

      <group ref={groupRef} rotation={[0.14, 0, 0]}>
        <mesh geometry={geometries.baseBand} material={silverMaterial} />
        <mesh
          geometry={geometries.rimTorus}
          material={silverMaterial}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, -0.13, 0]}
        />
        <mesh
          geometry={geometries.rimTorus}
          material={silverMaterial}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0.13, 0]}
        />

        {SPIRE_ANGLES.map((angle, idx) => {
          const radius = 1.08;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const isFront = idx === 0;
          return (
            <group key={angle} position={[x, 0.4, z]} rotation={[0, -angle, 0]}>
              <mesh
                geometry={geometries.spire}
                material={silverMaterial}
                scale={isFront ? [1.15, 1.25, 1.15] : [1, 1, 1]}
              />
              {isFront ? (
                <mesh
                  geometry={geometries.crestGem}
                  material={crimsonMaterial}
                  position={[0, 0.39, 0]}
                />
              ) : null}
            </group>
          );
        })}
      </group>

      {/* Procedural studio reflections — zero external HDRI network calls */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2}
          color="#F2F0EC"
          scale={[6, 2, 1]}
          position={[0, 4, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#BFC1C5"
          scale={[4, 4, 1]}
          position={[-4, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.6}
          color="#9E2028"
          scale={[3, 2, 1]}
          position={[4, -1, -2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>
    </>
  );
}

interface Crown3DSceneProps {
  readonly isActive: boolean;
}

export function Crown3DScene({ isActive }: Crown3DSceneProps): ReactElement {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isActive ? 'always' : 'demand'}
      camera={{ position: [0, 0.6, 4.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-label="Interactive 3D Silver Crown procedural stand-in"
    >
      <SilverCrownModel isActive={isActive} />
    </Canvas>
  );
}

export default Crown3DScene;
