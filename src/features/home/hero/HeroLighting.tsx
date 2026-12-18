import { Environment, Lightformer } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, type ReactElement } from 'react';
import type * as THREE from 'three';
import { HERO_PALETTE } from '@/features/home/hero/heroConfig';

interface HeroLightingProps {
  readonly isActive: boolean;
}

/**
 * Procedural studio lighting & reflection environment for the chrome crown
 * and refractive glass KING typography. Zero external HDRI network requests.
 */
export function HeroLighting({ isActive }: HeroLightingProps): ReactElement {
  const sweepLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame((state) => {
    if (!isActive || !sweepLightRef.current) return;
    const t = state.clock.getElapsedTime();
    // Slow sweeping specular key light across the chrome & glass bevels
    sweepLightRef.current.position.x = Math.sin(t * 0.38) * 5.2;
    sweepLightRef.current.position.y = 3.2 + Math.cos(t * 0.27) * 0.6;
  });

  return (
    <>
      <ambientLight intensity={0.28} color={HERO_PALETTE.ivory} />

      {/* Animated studio key light creating traveling chrome & glass highlights */}
      <directionalLight
        ref={sweepLightRef}
        position={[3.5, 3.4, 4.5]}
        intensity={2.6}
        color={HERO_PALETTE.ivory}
      />

      {/* Cool silver rim light from behind-left for crisp bevel separation */}
      <directionalLight position={[-4.5, 2.2, -3.5]} intensity={1.8} color={HERO_PALETTE.chrome} />

      {/* Restrained crimson under-fill echoing stage lighting */}
      <pointLight position={[0, -2.6, 2.4]} intensity={1.4} distance={10} color={HERO_PALETTE.crimson} />

      <Environment resolution={256}>
        {/* Overhead softbox */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color={HERO_PALETTE.ivory}
          scale={[8, 2.5, 1]}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        {/* Left crisp chrome reflection strip */}
        <Lightformer
          form="rect"
          intensity={2.2}
          color={HERO_PALETTE.chrome}
          scale={[2.2, 7, 1]}
          position={[-5, 1, 2.5]}
          rotation={[0, Math.PI / 2.3, 0]}
        />
        {/* Right specular strip */}
        <Lightformer
          form="rect"
          intensity={1.9}
          color={HERO_PALETTE.ivory}
          scale={[2.2, 6, 1]}
          position={[5, 1.5, 2]}
          rotation={[0, -Math.PI / 2.3, 0]}
        />
        {/* Subtle dark charcoal horizon band for realistic metallic contrast */}
        <Lightformer
          form="ring"
          intensity={0.45}
          color={HERO_PALETTE.charcoal}
          scale={[10, 10, 1]}
          position={[0, -3.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
        {/* Restrained crimson accent bounce */}
        <Lightformer
          form="rect"
          intensity={0.85}
          color={HERO_PALETTE.crimson}
          scale={[4, 1.5, 1]}
          position={[0, -2.5, -3]}
          rotation={[-Math.PI / 4, 0, 0]}
        />
      </Environment>
    </>
  );
}
