import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef, type ReactElement, type RefObject } from 'react';
import * as THREE from 'three';
import {
  HERO_ANIMATION_CONFIG,
  HERO_CROWN_CONFIG,
  HERO_PALETTE,
} from '@/features/home/hero/heroConfig';

interface Crown3DProps {
  readonly isActive: boolean;
  readonly pointerRef: RefObject<{ x: number; y: number }>;
  readonly positionY: number;
  readonly targetScale: number;
}

/**
 * Builds a beveled royal spire blade using ExtrudeGeometry for crisp metallic edges.
 */
function createSpireGeometry(height: number, baseWidth: number): THREE.ExtrudeGeometry {
  const halfW = baseWidth / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-halfW, 0);
  shape.quadraticCurveTo(-halfW * 0.52, height * 0.48, 0, height);
  shape.quadraticCurveTo(halfW * 0.52, height * 0.48, halfW, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.translate(0, 0, -0.021);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a sculpted circular crown band with stepped lower molding,
 * recessed central channel, and upper chamfered rim via LatheGeometry.
 */
function createCrownBandGeometry(radius: number, height: number): THREE.LatheGeometry {
  const h2 = height / 2;
  const t = 0.055; // wall thickness
  const points: THREE.Vector2[] = [
    new THREE.Vector2(radius - t, -h2),
    new THREE.Vector2(radius + 0.025, -h2),
    new THREE.Vector2(radius + 0.035, -h2 + 0.035),
    new THREE.Vector2(radius + 0.008, -h2 + 0.055),
    new THREE.Vector2(radius + 0.008, h2 - 0.055),
    new THREE.Vector2(radius + 0.032, h2 - 0.032),
    new THREE.Vector2(radius + 0.02, h2),
    new THREE.Vector2(radius - t, h2),
    new THREE.Vector2(radius - t, -h2),
  ];

  const geo = new THREE.LatheGeometry(points, 64);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds sweeping curved metallic arches connecting adjacent spires.
 */
function createConnectingArchGeometry(
  radius: number,
  angleA: number,
  angleB: number,
  startY: number,
  sagY: number,
): THREE.TubeGeometry {
  const midAngle = (angleA + angleB) / 2;
  const p0 = new THREE.Vector3(Math.cos(angleA) * radius, startY, Math.sin(angleA) * radius);
  const p1 = new THREE.Vector3(
    Math.cos(THREE.MathUtils.lerp(angleA, midAngle, 0.5)) * (radius * 0.99),
    sagY + 0.06,
    Math.sin(THREE.MathUtils.lerp(angleA, midAngle, 0.5)) * (radius * 0.99),
  );
  const p2 = new THREE.Vector3(
    Math.cos(midAngle) * (radius * 0.97),
    sagY,
    Math.sin(midAngle) * (radius * 0.97),
  );
  const p3 = new THREE.Vector3(
    Math.cos(THREE.MathUtils.lerp(midAngle, angleB, 0.5)) * (radius * 0.99),
    sagY + 0.06,
    Math.sin(THREE.MathUtils.lerp(midAngle, angleB, 0.5)) * (radius * 0.99),
  );
  const p4 = new THREE.Vector3(Math.cos(angleB) * radius, startY, Math.sin(angleB) * radius);

  const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4]);
  return new THREE.TubeGeometry(curve, 24, 0.017, 10, false);
}

/**
 * Custom procedural 3D polished chrome royal crown.
 * Symmetrical open-pointed silhouette with beveled spires, sweeping connecting arches,
 * engraved-style collar rings, and restrained crimson/obsidian accents.
 */
export function Crown3D({
  isActive,
  pointerRef,
  positionY,
  targetScale,
}: Crown3DProps): ReactElement {
  const outerRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);

  const materials = useMemo(() => {
    const chrome = new THREE.MeshPhysicalMaterial({
      color: HERO_PALETTE.chrome,
      metalness: 1.0,
      roughness: 0.075,
      clearcoat: 0.9,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.9,
      reflectivity: 1.0,
    });

    const brushedChrome = new THREE.MeshPhysicalMaterial({
      color: '#A7AAAF',
      metalness: 0.96,
      roughness: 0.2,
      clearcoat: 0.4,
      envMapIntensity: 1.5,
    });

    const crimsonGem = new THREE.MeshPhysicalMaterial({
      color: HERO_PALETTE.crimson,
      metalness: 0.25,
      roughness: 0.12,
      clearcoat: 1.0,
      ior: 1.75,
      envMapIntensity: 1.6,
    });

    return { chrome, brushedChrome, crimsonGem };
  }, []);

  const geometries = useMemo(() => {
    const r = HERO_CROWN_CONFIG.baseRadius;
    const h = HERO_CROWN_CONFIG.bandHeight;

    const baseBand = createCrownBandGeometry(r, h);
    const upperCollar = new THREE.TorusGeometry(r + 0.018, 0.016, 14, 64);
    const lowerCollar = new THREE.TorusGeometry(r + 0.022, 0.018, 14, 64);
    const filigreeRing = new THREE.TorusGeometry(r + 0.012, 0.008, 10, 64);

    const primarySpire = createSpireGeometry(0.68, 0.22);
    const secondarySpire = createSpireGeometry(0.46, 0.16);
    const primaryFinial = new THREE.OctahedronGeometry(0.044, 1);
    const secondaryFinial = new THREE.SphereGeometry(0.028, 16, 16);
    const cabochonGem = new THREE.OctahedronGeometry(0.038, 1);

    const total = HERO_CROWN_CONFIG.totalSpires;
    const archGeometries: THREE.TubeGeometry[] = [];
    for (let i = 0; i < total; i += 1) {
      const a = (i * Math.PI * 2) / total;
      const b = ((i + 1) * Math.PI * 2) / total;
      archGeometries.push(createConnectingArchGeometry(r, a, b, h * 0.5 + 0.16, h * 0.5 + 0.04));
    }

    return {
      baseBand,
      upperCollar,
      lowerCollar,
      filigreeRing,
      primarySpire,
      secondarySpire,
      primaryFinial,
      secondaryFinial,
      cabochonGem,
      archGeometries,
    };
  }, []);

  // Dispose GPU resources cleanly on unmount
  useEffect(() => {
    return () => {
      materials.chrome.dispose();
      materials.brushedChrome.dispose();
      materials.crimsonGem.dispose();
      geometries.baseBand.dispose();
      geometries.upperCollar.dispose();
      geometries.lowerCollar.dispose();
      geometries.filigreeRing.dispose();
      geometries.primarySpire.dispose();
      geometries.secondarySpire.dispose();
      geometries.primaryFinial.dispose();
      geometries.secondaryFinial.dispose();
      geometries.cabochonGem.dispose();
      geometries.archGeometries.forEach((g) => {
        g.dispose();
      });
    };
  }, [geometries, materials]);

  // GSAP cinematic entrance: crown emerges subtly from darkness before KING appears
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        outer.scale,
        { x: targetScale * 0.72, y: targetScale * 0.72, z: targetScale * 0.72 },
        {
          x: targetScale,
          y: targetScale,
          z: targetScale,
          duration: HERO_ANIMATION_CONFIG.crownRevealDuration,
          delay: HERO_ANIMATION_CONFIG.crownRevealDelay,
          ease: 'power3.out',
        },
      );

      gsap.fromTo(
        outer.position,
        { y: positionY + 0.35, z: -0.9 },
        {
          y: positionY,
          z: 0,
          duration: HERO_ANIMATION_CONFIG.crownRevealDuration,
          delay: HERO_ANIMATION_CONFIG.crownRevealDelay,
          ease: 'power3.out',
        },
      );
    });

    return () => {
      ctx.revert();
    };
  }, [positionY, targetScale]);

  // Smooth delta-time rotation, floating, and subtle pointer tilt
  useFrame((state, delta) => {
    if (!isActive || !outerRef.current || !spinRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    // Continuous slow 360-degree rotation
    spinRef.current.rotation.y += clampedDelta * HERO_CROWN_CONFIG.rotationSpeed;

    // Gentle vertical floating
    const floatOffset =
      Math.sin(elapsed * HERO_CROWN_CONFIG.floatFrequency) * HERO_CROWN_CONFIG.floatAmplitude;
    outerRef.current.position.y = positionY + floatOffset;

    // Subtle natural tilt + pointer-driven micro-perspective
    const targetTiltX =
      0.16 +
      Math.sin(elapsed * 0.55) * HERO_CROWN_CONFIG.tiltAmplitude +
      pointerRef.current.y * HERO_CROWN_CONFIG.pointerTiltStrength;
    const targetTiltZ =
      Math.cos(elapsed * 0.45) * (HERO_CROWN_CONFIG.tiltAmplitude * 0.6) -
      pointerRef.current.x * HERO_CROWN_CONFIG.pointerTiltStrength;

    const lerpFactor = 1 - Math.exp(-5 * clampedDelta);
    outerRef.current.rotation.x = THREE.MathUtils.lerp(
      outerRef.current.rotation.x,
      targetTiltX,
      lerpFactor,
    );
    outerRef.current.rotation.z = THREE.MathUtils.lerp(
      outerRef.current.rotation.z,
      targetTiltZ,
      lerpFactor,
    );
  });

  const spireIndices = useMemo(
    () => Array.from({ length: HERO_CROWN_CONFIG.totalSpires }, (_, i) => i),
    [],
  );

  const r = HERO_CROWN_CONFIG.baseRadius;
  const h2 = HERO_CROWN_CONFIG.bandHeight / 2;

  return (
    <group ref={outerRef} position={[0, positionY, 0]} scale={targetScale} rotation={[0.16, 0, 0]}>
      <group ref={spinRef}>
        {/* Main sculpted circular band */}
        <mesh geometry={geometries.baseBand} material={materials.chrome} />

        {/* Upper & lower molded collar rings */}
        <mesh
          geometry={geometries.upperCollar}
          material={materials.chrome}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, h2 - 0.01, 0]}
        />
        <mesh
          geometry={geometries.lowerCollar}
          material={materials.chrome}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, -h2 + 0.01, 0]}
        />
        {/* Recessed filigree accent ring */}
        <mesh
          geometry={geometries.filigreeRing}
          material={materials.brushedChrome}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0, 0]}
        />

        {/* Sweeping connecting arches */}
        {geometries.archGeometries.map((archGeo, idx) => (
          <mesh key={`arch-${String(idx)}`} geometry={archGeo} material={materials.chrome} />
        ))}

        {/* 8 Symmetrical upward-pointing spires */}
        {spireIndices.map((idx) => {
          const angle = (idx * Math.PI * 2) / HERO_CROWN_CONFIG.totalSpires;
          const isPrimary = idx % 2 === 0;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;

          return (
            <group
              key={`spire-${String(idx)}`}
              position={[x, h2 - 0.01, z]}
              rotation={[0, -angle + Math.PI / 2, 0]}
            >
              <mesh
                geometry={isPrimary ? geometries.primarySpire : geometries.secondarySpire}
                material={materials.chrome}
                rotation={[-0.08, 0, 0]}
              />
              {/* Finial at spire tip */}
              <mesh
                geometry={isPrimary ? geometries.primaryFinial : geometries.secondaryFinial}
                material={materials.chrome}
                position={[0, isPrimary ? 0.7 : 0.48, isPrimary ? -0.055 : -0.038]}
              />
              {/* Restrained crimson cabochon on primary cardinal spires */}
              {isPrimary ? (
                <mesh
                  geometry={geometries.cabochonGem}
                  material={materials.crimsonGem}
                  position={[0, -0.09, 0.032]}
                  scale={[0.85, 1.1, 0.55]}
                />
              ) : null}
            </group>
          );
        })}
      </group>
    </group>
  );
}
