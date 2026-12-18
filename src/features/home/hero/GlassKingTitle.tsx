import { MeshTransmissionMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef, type ReactElement, type RefObject } from 'react';
import * as THREE from 'three';
import {
  HERO_ANIMATION_CONFIG,
  HERO_PALETTE,
  HERO_TYPOGRAPHY_CONFIG,
} from '@/features/home/hero/heroConfig';

type LetterChar = (typeof HERO_TYPOGRAPHY_CONFIG.letters)[number];

interface LetterSpec {
  readonly char: LetterChar;
  readonly xOffset: number;
  readonly createShape: () => THREE.Shape;
}

function createShapeK(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.47, -0.825);
  s.lineTo(-0.19, -0.825);
  s.lineTo(-0.19, -0.18);
  s.lineTo(0.19, -0.825);
  s.lineTo(0.48, -0.825);
  s.lineTo(0.03, 0.0);
  s.lineTo(0.46, 0.825);
  s.lineTo(0.17, 0.825);
  s.lineTo(-0.19, 0.14);
  s.lineTo(-0.19, 0.825);
  s.lineTo(-0.47, 0.825);
  s.closePath();
  return s;
}

function createShapeI(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.17, -0.825);
  s.lineTo(0.17, -0.825);
  s.lineTo(0.17, 0.825);
  s.lineTo(-0.17, 0.825);
  s.closePath();
  return s;
}

function createShapeN(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.47, -0.825);
  s.lineTo(-0.2, -0.825);
  s.lineTo(-0.2, 0.24);
  s.lineTo(0.19, -0.825);
  s.lineTo(0.47, -0.825);
  s.lineTo(0.47, 0.825);
  s.lineTo(0.2, 0.825);
  s.lineTo(0.2, -0.24);
  s.lineTo(-0.19, 0.825);
  s.lineTo(-0.47, 0.825);
  s.closePath();
  return s;
}

function createShapeG(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0.47, 0.34);
  s.lineTo(0.47, 0.62);
  s.lineTo(0.27, 0.825);
  s.lineTo(-0.27, 0.825);
  s.lineTo(-0.48, 0.62);
  s.lineTo(-0.48, -0.62);
  s.lineTo(-0.27, -0.825);
  s.lineTo(0.27, -0.825);
  s.lineTo(0.48, -0.62);
  s.lineTo(0.48, 0.06);
  s.lineTo(0.02, 0.06);
  s.lineTo(0.02, -0.19);
  s.lineTo(0.21, -0.19);
  s.lineTo(0.21, -0.5);
  s.lineTo(0.12, -0.56);
  s.lineTo(-0.12, -0.56);
  s.lineTo(-0.21, -0.5);
  s.lineTo(-0.21, 0.5);
  s.lineTo(-0.12, 0.56);
  s.lineTo(0.12, 0.56);
  s.lineTo(0.21, 0.5);
  s.lineTo(0.21, 0.34);
  s.closePath();
  return s;
}

const LETTER_SPECS: readonly LetterSpec[] = [
  { char: 'K', xOffset: -1.32, createShape: createShapeK },
  { char: 'I', xOffset: -0.52, createShape: createShapeI },
  { char: 'N', xOffset: 0.28, createShape: createShapeN },
  { char: 'G', xOffset: 1.38, createShape: createShapeG },
];

interface GlassKing3DProps {
  readonly isActive: boolean;
  readonly pointerRef: RefObject<{ x: number; y: number }>;
  readonly refractionTexture: THREE.Texture | null;
  readonly positionY: number;
  readonly targetScale: number;
}

/**
 * True 3D extruded refractive optical-glass KING wordmark.
 * - Uses beveled ExtrudeGeometry for physical glass thickness and edge highlights.
 * - Uses Drei MeshTransmissionMaterial with live video/poster refraction texture.
 * - Animates in with a staggered heavy-glass elastic settle via GSAP.
 */
export function GlassKing3D({
  isActive,
  pointerRef,
  refractionTexture,
  positionY,
  targetScale,
}: GlassKing3DProps): ReactElement {
  const wordGroupRef = useRef<THREE.Group>(null);
  const letterRefs = useRef<Array<THREE.Mesh | null>>([]);

  const geometries = useMemo(() => {
    const cfg = HERO_TYPOGRAPHY_CONFIG.glass3D;
    return LETTER_SPECS.map((spec) => {
      const geo = new THREE.ExtrudeGeometry(spec.createShape(), {
        depth: cfg.letterDepth,
        bevelEnabled: true,
        bevelThickness: cfg.bevelThickness,
        bevelSize: cfg.bevelSize,
        bevelSegments: cfg.bevelSegments,
        curveSegments: 12,
      });
      geo.translate(0, 0, -cfg.letterDepth / 2);
      geo.computeVertexNormals();
      return geo;
    });
  }, []);

  useEffect(() => {
    return () => {
      geometries.forEach((geo) => {
        geo.dispose();
      });
    };
  }, [geometries]);

  // GSAP heavy-glass elastic entrance sequence
  useEffect(() => {
    const wordGroup = wordGroupRef.current;
    const meshes = letterRefs.current.filter((m): m is THREE.Mesh => m !== null);
    if (!wordGroup || meshes.length === 0) return;

    const ctx = gsap.context(() => {
      meshes.forEach((mesh, idx) => {
        const delay =
          HERO_ANIMATION_CONFIG.titleStartDelay + idx * HERO_ANIMATION_CONFIG.letterStagger;

        gsap.fromTo(
          mesh.scale,
          { x: 0.7, y: 0.7, z: 0.55 },
          {
            x: 1,
            y: 1,
            z: 1,
            duration: HERO_ANIMATION_CONFIG.letterRevealDuration,
            delay,
            ease: 'elastic.out(1, 0.58)',
          },
        );

        gsap.fromTo(
          mesh.position,
          { y: -0.28, z: -0.85 },
          {
            y: 0,
            z: 0,
            duration: HERO_ANIMATION_CONFIG.letterRevealDuration * 0.85,
            delay,
            ease: 'power3.out',
          },
        );

        gsap.fromTo(
          mesh.rotation,
          { x: 0.14, y: (idx - 1.5) * 0.08 },
          {
            x: 0,
            y: 0,
            duration: HERO_ANIMATION_CONFIG.letterRevealDuration * 0.9,
            delay,
            ease: 'power3.out',
          },
        );
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  // Subtle idle float + pointer-driven micro-perspective
  useFrame((state, delta) => {
    if (!isActive || !wordGroupRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    const idleFloatY = Math.sin(elapsed * 0.7) * 0.022;
    wordGroupRef.current.position.y = positionY + idleFloatY;

    const targetRotX = -pointerRef.current.y * 0.055;
    const targetRotY = pointerRef.current.x * 0.075;
    const lerpFactor = 1 - Math.exp(-4.5 * clampedDelta);

    wordGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      wordGroupRef.current.rotation.x,
      targetRotX,
      lerpFactor,
    );
    wordGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      wordGroupRef.current.rotation.y,
      targetRotY,
      lerpFactor,
    );
  });

  const cfg = HERO_TYPOGRAPHY_CONFIG.glass3D;

  return (
    <group ref={wordGroupRef} position={[0, positionY, 0]} scale={targetScale}>
      {LETTER_SPECS.map((spec, idx) => (
        <mesh
          key={spec.char}
          ref={(el) => {
            letterRefs.current[idx] = el;
          }}
          geometry={geometries[idx]}
          position={[spec.xOffset, 0, 0]}
        >
          <MeshTransmissionMaterial
            background={refractionTexture ?? new THREE.Color(HERO_PALETTE.obsidian)}
            transmission={cfg.transmission}
            thickness={cfg.thickness}
            ior={cfg.ior}
            chromaticAberration={cfg.chromaticAberration}
            roughness={cfg.roughness}
            clearcoat={cfg.clearcoat}
            clearcoatRoughness={cfg.clearcoatRoughness}
            distortion={0.16}
            distortionScale={0.28}
            temporalDistortion={0.05}
            metalness={0.08}
            color="#E8EAED"
            attenuationColor={HERO_PALETTE.chrome}
            attenuationDistance={2.6}
            envMapIntensity={2.1}
            samples={6}
            resolution={512}
          />
        </mesh>
      ))}
    </group>
  );
}

interface GlassKingFallbackProps {
  readonly className?: string;
}

/**
 * Non-WebGL / reduced-motion optical glass wordmark fallback.
 * Uses SVG specular lighting & displacement filter + layered metallic edge highlights
 * rather than plain text-shadow or a generic frosted-glass box.
 */
export function GlassKingFallback({ className = '' }: GlassKingFallbackProps): ReactElement {
  return (
    <div
      className={`pointer-events-none relative flex w-full items-center justify-center select-none ${className}`}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="king-optical-glass" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.028"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="4"
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
            <feSpecularLighting
              in="noise"
              surfaceScale="3"
              specularConstant="1.15"
              specularExponent="28"
              lightingColor="#F2F0EC"
              result="spec"
            >
              <fePointLight x="400" y="-150" z="320" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="specMask" />
            <feComposite in="refracted" in2="specMask" operator="arithmetic" k1="0" k2="1" k3="0.65" k4="0" />
          </filter>
        </defs>
      </svg>

      <h1
        className="font-[family-name:var(--font-hero)] font-normal leading-[0.82] tracking-[-0.02em] text-transparent"
        style={{
          fontSize: HERO_TYPOGRAPHY_CONFIG.fallbackClamp,
          WebkitTextStroke: '1.5px rgba(242, 240, 236, 0.58)',
          backgroundImage:
            'linear-gradient(155deg, rgba(242,240,236,0.42) 0%, rgba(197,199,202,0.14) 38%, rgba(255,255,255,0.28) 54%, rgba(197,199,202,0.08) 78%, rgba(242,240,236,0.34) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: 'url(#king-optical-glass) drop-shadow(0 18px 42px rgba(8, 8, 8, 0.72))',
        }}
      >
        {HERO_TYPOGRAPHY_CONFIG.wordmark}
      </h1>
    </div>
  );
}
