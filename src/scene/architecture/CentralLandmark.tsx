import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  darkTitaniumMaterial,
  titaniumStructuralMaterial,
  metalExoskeletonMaterial,
  brushedAlloyMaterial,
  pearlWhiteMaterial,
  precastConcreteMaterial,
  softSilverMaterial,
  champagneSilverMaterial,
  cobaltGlassMaterial,
  clearLobbyGlassMaterial,
  windowGridMaterial,
  cyanGlowMaterial,
  blueGlowMaterial,
  orangeGlowMaterial,
  whiteGlowMaterial,
  warmGlowMaterial,
  redBeaconMaterial,
} from '../materials';
import { InstancedBoxes, type BoxInstanceItem } from '../utils/InstancedPrimitives';
import { useDistrict, useGraphicsQuality } from '../../context';

function ColonnadePillarsInstanced({ castShadow }: { castShadow: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const capRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    if (!meshRef.current || !capRef.current) return;
    const dummy = new THREE.Object3D();
    const radius = 9.8;

    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI * 2) / 16;
      dummy.position.set(Math.cos(angle) * radius, 2.5, Math.sin(angle) * radius);
      dummy.rotation.set(0, -angle, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(Math.cos(angle) * radius, 4.1, Math.sin(angle) * radius);
      dummy.updateMatrix();
      capRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    capRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group name="instanced-colonnade">
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, 16]}
        material={champagneSilverMaterial}
        castShadow={castShadow}
      >
        <boxGeometry args={[0.55, 3.4, 0.55]} />
      </instancedMesh>
      <instancedMesh
        ref={capRef}
        args={[undefined, undefined, 16]}
        material={pearlWhiteMaterial}
      >
        <boxGeometry args={[0.75, 0.2, 0.75]} />
      </instancedMesh>
    </group>
  );
}

/**
 * CentralLandmark — The Monumental Techfest Innovation Tower (Milestone 3.0 Interactive)
 *
 * Capabilities:
 * - Interactive 3D pointer hover & click selection
 * - Traveling exterior panoramic glass elevators
 * - Segmented architectural crown, dual counter-rotating halos, and soaring telemetry spire
 * - Visual highlight response when active
 */
export function CentralLandmark() {
  const crownBeaconRef = useRef<THREE.Mesh>(null);
  const crownRingRef = useRef<THREE.Group>(null);
  const secondaryRingRef = useRef<THREE.Group>(null);
  const elevatorNorthRef = useRef<THREE.Group>(null);
  const elevatorSouthRef = useRef<THREE.Group>(null);
  const apexStrobeRef = useRef<THREE.Mesh>(null);

  const { selectedDistrict, selectDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const isSelected = selectedDistrict === 'core';
  const shouldCastShadow = settings.shadowCasting === 'all';
  const castGeneralShadow = settings.shadowCasting !== 'none';

  const shaftDivRings = useMemo<BoxInstanceItem[]>(() => {
    const list: BoxInstanceItem[] = [];
    [
      { x: -1.9, z: -1.9 },
      { x: 1.9, z: -1.9 },
      { x: 1.9, z: 1.9 },
      { x: -1.9, z: 1.9 },
    ].forEach((s) => {
      [-9, -4.5, 0, 4.5, 9].forEach((fY) => {
        list.push({ pos: [s.x, 40.5 + fY, s.z], size: [2.55, 0.18, 2.55] });
      });
    });
    return list;
  }, []);

  // Dynamic animations: Breathing crown core, counter-rotating halos, traveling elevators, apex strobe
  useFrame(({ clock }) => {
    if (!settings.enableSecondaryAnimations) return;
    const t = clock.getElapsedTime();

    // Crown energy pulsation
    if (crownBeaconRef.current) {
      const pulseSpeed = isSelected ? 3.0 : 2.2;
      const pulseAmp = isSelected ? 0.14 : 0.08;
      const scale = 1.0 + Math.sin(t * pulseSpeed) * pulseAmp;
      crownBeaconRef.current.scale.set(scale, scale, scale);
    }

    // Counter-rotating crown halos
    if (crownRingRef.current) {
      crownRingRef.current.rotation.y = t * (isSelected ? 0.09 : 0.05);
    }
    if (secondaryRingRef.current) {
      secondaryRingRef.current.rotation.y = -t * (isSelected ? 0.06 : 0.035);
    }

    // Panoramic exterior elevators traveling along lower core (Y: 9 to 24)
    if (elevatorNorthRef.current) {
      const elevY = 9 + ((Math.sin(t * 0.55) + 1) / 2) * 14.5;
      elevatorNorthRef.current.position.y = elevY;
    }
    if (elevatorSouthRef.current) {
      const elevY = 9 + ((Math.cos(t * 0.45) + 1) / 2) * 14.5;
      elevatorSouthRef.current.position.y = elevY;
    }

    // Apex aviation strobe blink
    if (apexStrobeRef.current) {
      const blink = (Math.sin(t * 4.0) + 1) / 2 > 0.82 ? 1.0 : 0.2;
      apexStrobeRef.current.scale.set(blink, blink, blink);
    }
  });

  return (
    <group
      name="techfest-innovation-tower"
      position={[0, 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('core');
      }}
    >
      {/* Interactive Selection Highlight Aura around Base */}
      {isSelected && (
        <mesh position={[0, 0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[11.8, 12.4, 32]} />
          <meshBasicMaterial color="#39DDF4" transparent opacity={isSelected ? 0.85 : 0.4} />
        </mesh>
      )}

      {/* ─────────────────────────────────────────────────────────────
          LEVEL 1: GRAND PODIUM, COLONNADE & BUTTRESSES (Y: 0.8 to 7.0)
      ────────────────────────────────────────────────────────────── */}
      <group name="podium-foundation">
        {/* Tiered Octagonal Base Slabs */}
        <mesh position={[0, 1.8, 0]} material={precastConcreteMaterial} receiveShadow={settings.shadows} castShadow={settings.shadowCasting !== 'none'}>
          <cylinderGeometry args={[9.2, 11.2, 2.0, 8]} />
        </mesh>
        <mesh position={[0, 3.8, 0]} material={pearlWhiteMaterial} receiveShadow={settings.shadows} castShadow={settings.shadowCasting !== 'none'}>
          <cylinderGeometry args={[8.5, 9.2, 2.0, 8]} />
        </mesh>
        <mesh position={[0, 5.0, 0]} material={brushedAlloyMaterial}>
          <cylinderGeometry args={[8.6, 8.6, 0.4, 8]} />
        </mesh>

        {/* 16 Monumental Perimeter Colonnade Pillars (Instanced) */}
        <ColonnadePillarsInstanced castShadow={settings.shadowCasting === 'all'} />

        {/* Four Massive Angled Corner Buttress Pylons */}
        {[Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].map(
          (angle, idx) => (
            <group key={`buttress-pylon-${idx}`} rotation={[0, angle, 0]}>
              <mesh
                position={[8.8, 3.5, 0]}
                rotation={[0, 0, -Math.PI / 8]}
                material={pearlWhiteMaterial}
                castShadow={shouldCastShadow}
              >
                <boxGeometry args={[1.8, 7.2, 2.2]} />
              </mesh>
              {/* Illuminated Edge Ridge */}
              <mesh
                position={[9.45, 3.5, 0]}
                rotation={[0, 0, -Math.PI / 8]}
                material={cyanGlowMaterial}
              >
                <boxGeometry args={[0.08, 7.1, 0.25]} />
              </mesh>
            </group>
          )
        )}

        {/* Four Grand Axial Entrance Portals & Canopies with Architectural Detail */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
          <group key={`entrance-portal-${idx}`} rotation={[0, angle, 0]}>
            {/* Double-Height Glazed Entrance Lobby */}
            <mesh position={[0, 3.2, 8.5]} material={clearLobbyGlassMaterial}>
              <boxGeometry args={[4.4, 4.0, 0.4]} />
            </mesh>
            {/* Interior Warm Lobby Illumination Core */}
            <mesh position={[0, 3.0, 8.2]} material={warmGlowMaterial}>
              <boxGeometry args={[3.6, 3.2, 0.1]} />
            </mesh>
            {/* Entrance Revolving Door Cylindrical Portal */}
            <mesh position={[0, 2.0, 8.65]} material={champagneSilverMaterial}>
              <cylinderGeometry args={[0.9, 0.9, 2.2, 12, 1, true]} />
            </mesh>
            <mesh position={[0, 2.0, 8.65]} material={cobaltGlassMaterial}>
              <cylinderGeometry args={[0.88, 0.88, 2.1, 12]} />
            </mesh>
            {/* Projecting High-Tech Cantilever Canopy */}
            <mesh position={[0, 5.2, 9.7]} material={titaniumStructuralMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[5.0, 0.35, 2.4]} />
            </mesh>
            {/* Canopy Structural Stainless Steel Tie-Rods (Anchoring back to tower facade) */}
            {[-1.8, 1.8].map((rx, rIdx) => (
              <mesh
                key={`canopy-rod-${rIdx}`}
                position={[rx, 6.2, 9.2]}
                rotation={[0.65, 0, 0]}
                material={champagneSilverMaterial}
              >
                <cylinderGeometry args={[0.03, 0.03, 2.4, 6]} />
              </mesh>
            ))}
            {/* Canopy Glowing Cyan Soffit Trim */}
            <mesh position={[0, 5.0, 9.7]} material={cyanGlowMaterial}>
              <boxGeometry args={[4.8, 0.05, 2.2]} />
            </mesh>
            {/* Entrance Portal Architectural Mullions */}
            <mesh position={[-2.2, 3.2, 8.7]} material={brushedAlloyMaterial}>
              <boxGeometry args={[0.2, 3.8, 0.25]} />
            </mesh>
            <mesh position={[2.2, 3.2, 8.7]} material={brushedAlloyMaterial}>
              <boxGeometry args={[0.2, 3.8, 0.25]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ─────────────────────────────────────────────────────────────
          LEVEL 2: LOWER TOWER CORE & ELEVATORS (Y: 6.5 to 25.5)
      ────────────────────────────────────────────────────────────── */}
      <group name="lower-tower-core">
        {/* Core Structural Mass */}
        <mesh position={[0, 16.0, 0]} material={darkTitaniumMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
          <boxGeometry args={[7.4, 19.0, 7.4]} />
        </mesh>

        {/* Express Horizontal Precast Floor Slabs with Shadow Reveals */}
        {[10.0, 14.0, 18.0, 22.0].map((slabY, sIdx) => (
          <group key={`core-express-slab-${sIdx}`} position={[0, slabY, 0]}>
            <mesh material={pearlWhiteMaterial} castShadow={shouldCastShadow} receiveShadow={settings.shadows}>
              <boxGeometry args={[7.85, 0.28, 7.85]} />
            </mesh>
            <mesh position={[0, -0.16, 0]} material={darkTitaniumMaterial}>
              <boxGeometry args={[7.7, 0.04, 7.7]} />
            </mesh>
          </group>
        ))}

        {/* Realistic Window Grid Curtain Facades (All 4 faces) */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
          <group key={`lower-facade-grid-${idx}`} rotation={[0, angle, 0]}>
            {/* Window Grid Inset Screen */}
            <mesh position={[0, 16.0, 3.72]} material={windowGridMaterial}>
              <boxGeometry args={[5.2, 18.0, 0.06]} />
            </mesh>

            {/* Continuous Vertical Cyan Illumination Ribs */}
            <mesh position={[-1.8, 16.0, 3.82]} material={cyanGlowMaterial}>
              <boxGeometry args={[0.14, 18.5, 0.12]} />
            </mesh>
            <mesh position={[1.8, 16.0, 3.82]} material={cyanGlowMaterial}>
              <boxGeometry args={[0.14, 18.5, 0.12]} />
            </mesh>
            {/* Central Blue Structural Spine */}
            <mesh position={[0, 16.0, 3.82]} material={blueGlowMaterial}>
              <boxGeometry args={[0.08, 18.5, 0.12]} />
            </mesh>

            {/* Horizontal Mechanical Service Belts with Louvers */}
            <mesh position={[0, 12.0, 3.8]} material={brushedAlloyMaterial}>
              <boxGeometry args={[5.4, 0.7, 0.2]} />
            </mesh>
            <mesh position={[0, 12.0, 3.88]} material={cyanGlowMaterial}>
              <boxGeometry args={[5.0, 0.1, 0.06]} />
            </mesh>

            <mesh position={[0, 20.0, 3.8]} material={brushedAlloyMaterial}>
              <boxGeometry args={[5.4, 0.7, 0.2]} />
            </mesh>
            <mesh position={[0, 20.0, 3.88]} material={cyanGlowMaterial}>
              <boxGeometry args={[5.0, 0.1, 0.06]} />
            </mesh>
          </group>
        ))}

        {/* Four Massive Structural Titanium Corner Pylons */}
        {[
          [-3.8, 3.8],
          [3.8, 3.8],
          [3.8, -3.8],
          [-3.8, -3.8],
        ].map(([cx, cz], idx) => (
          <group key={`tower-corner-pylon-${idx}`} position={[cx, 16.0, cz]}>
            <mesh material={pearlWhiteMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[1.6, 19.4, 1.6]} />
            </mesh>
            {/* Corner Chamfer Lighting Slot */}
            <mesh position={[0, 0, 0]} material={cyanGlowMaterial}>
              <boxGeometry args={[1.66, 19.0, 0.12]} />
            </mesh>
          </group>
        ))}

        {/* Dynamic Exterior Panoramic Glass Elevators */}
        {/* North Elevator Track & Moving Cab */}
        <group position={[0, 0, 3.9]}>
          <mesh position={[0, 16.0, 0]} material={metalExoskeletonMaterial}>
            <boxGeometry args={[0.6, 18.8, 0.2]} />
          </mesh>
          <mesh position={[-0.3, 16.0, 0.05]} material={cyanGlowMaterial}>
            <boxGeometry args={[0.04, 18.5, 0.04]} />
          </mesh>
          <mesh position={[0.3, 16.0, 0.05]} material={cyanGlowMaterial}>
            <boxGeometry args={[0.04, 18.5, 0.04]} />
          </mesh>
          <group ref={elevatorNorthRef} position={[0, 10, 0.35]}>
            <mesh material={cobaltGlassMaterial}>
              <boxGeometry args={[1.2, 1.8, 0.9]} />
            </mesh>
            <mesh position={[0, 0, 0]} material={whiteGlowMaterial}>
              <boxGeometry args={[0.8, 1.2, 0.6]} />
            </mesh>
            <mesh position={[0, -0.9, 0]} material={champagneSilverMaterial}>
              <boxGeometry args={[1.25, 0.15, 0.95]} />
            </mesh>
            <mesh position={[0, 0.9, 0]} material={champagneSilverMaterial}>
              <boxGeometry args={[1.25, 0.15, 0.95]} />
            </mesh>
          </group>
        </group>

        {/* South Elevator Track & Moving Cab */}
        <group position={[0, 0, -3.9]} rotation={[0, Math.PI, 0]}>
          <mesh position={[0, 16.0, 0]} material={metalExoskeletonMaterial}>
            <boxGeometry args={[0.6, 18.8, 0.2]} />
          </mesh>
          <mesh position={[-0.3, 16.0, 0.05]} material={cyanGlowMaterial}>
            <boxGeometry args={[0.04, 18.5, 0.04]} />
          </mesh>
          <mesh position={[0.3, 16.0, 0.05]} material={cyanGlowMaterial}>
            <boxGeometry args={[0.04, 18.5, 0.04]} />
          </mesh>
          <group ref={elevatorSouthRef} position={[0, 20, 0.35]}>
            <mesh material={cobaltGlassMaterial}>
              <boxGeometry args={[1.2, 1.8, 0.9]} />
            </mesh>
            <mesh position={[0, 0, 0]} material={cyanGlowMaterial}>
              <boxGeometry args={[0.8, 1.2, 0.6]} />
            </mesh>
            <mesh position={[0, -0.9, 0]} material={champagneSilverMaterial}>
              <boxGeometry args={[1.25, 0.15, 0.95]} />
            </mesh>
            <mesh position={[0, 0.9, 0]} material={champagneSilverMaterial}>
              <boxGeometry args={[1.25, 0.15, 0.95]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* ─────────────────────────────────────────────────────────────
          LEVEL 3: CANTILEVERED SKY-DECK & OBSERVATION GALLERY (Y: 25.5 to 29.5)
      ────────────────────────────────────────────────────────────── */}
      <group name="mid-tower-sky-deck" position={[0, 26.5, 0]}>
        {/* Cantilevered Octagonal Deck Body */}
        <mesh material={champagneSilverMaterial} castShadow={shouldCastShadow}>
          <cylinderGeometry args={[6.4, 5.0, 2.2, 8]} />
        </mesh>
        {/* 360-Degree Panoramic Glass Observation Gallery (Cobalt Blue Glass) */}
        <mesh position={[0, 0.2, 0]} material={cobaltGlassMaterial}>
          <cylinderGeometry args={[6.45, 5.8, 1.2, 8]} />
        </mesh>
        {/* Interior Observation Lounge Perimeter Columns visible through glass */}
        {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4].map(
          (ang, cIdx) => (
            <mesh
              key={`skydeck-col-${cIdx}`}
              position={[Math.cos(ang) * 5.4, 0.2, Math.sin(ang) * 5.4]}
              material={champagneSilverMaterial}
            >
              <cylinderGeometry args={[0.08, 0.1, 1.15, 6]} />
            </mesh>
          )
        )}
        {/* Interior Observation Deck Warm Ambient Core */}
        <mesh position={[0, 0.2, 0]} material={warmGlowMaterial}>
          <cylinderGeometry args={[5.2, 5.2, 0.8, 8]} />
        </mesh>
        {/* Perimeter Glowing Cyan Ribbon */}
        <mesh position={[0, -0.6, 0]} material={cyanGlowMaterial}>
          <cylinderGeometry args={[6.48, 6.48, 0.25, 8]} />
        </mesh>
        <mesh position={[0, 0.9, 0]} material={blueGlowMaterial}>
          <cylinderGeometry args={[6.1, 6.1, 0.15, 8]} />
        </mesh>

        {/* Under-Deck Structural Diagrid Struts */}
        {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4].map(
          (angle, idx) => (
            <mesh
              key={`diagrid-strut-${idx}`}
              position={[Math.cos(angle) * 4.6, -1.6, Math.sin(angle) * 4.6]}
              rotation={[0, -angle, 0.45]}
              material={champagneSilverMaterial}
            >
              <boxGeometry args={[0.7, 1.8, 0.7]} />
            </mesh>
          )
        )}
      </group>

      {/* ─────────────────────────────────────────────────────────────
          LEVEL 4: UPPER TOWER QUAD-SHAFT SPACING & ATRIUM (Y: 28.5 to 53.0)
      ────────────────────────────────────────────────────────────── */}
      <group name="upper-tower-quad-shafts">
        {/* Quad Spire Shafts with window grid texturing */}
        {[
          { x: -1.9, z: -1.9 },
          { x: 1.9, z: -1.9 },
          { x: 1.9, z: 1.9 },
          { x: -1.9, z: 1.9 },
        ].map((shaft, idx) => (
          <group key={`upper-quad-shaft-${idx}`} position={[shaft.x, 40.5, shaft.z]}>
            <mesh material={pearlWhiteMaterial} castShadow={castGeneralShadow}>
              <boxGeometry args={[2.4, 25.0, 2.4]} />
            </mesh>
            <mesh
              position={[shaft.x > 0 ? 1.05 : -1.05, 0, shaft.z > 0 ? 1.05 : -1.05]}
              material={windowGridMaterial}
            >
              <boxGeometry args={[0.9, 24.5, 0.9]} />
            </mesh>
            <mesh
              position={[shaft.x > 0 ? 1.25 : -1.25, 0, shaft.z > 0 ? 1.25 : -1.25]}
              material={cyanGlowMaterial}
            >
              <boxGeometry args={[0.18, 25.0, 0.18]} />
            </mesh>
          </group>
        ))}

        {/* Instanced Floor Slab Division Rings (20 -> 1 Draw Call) */}
        <InstancedBoxes items={shaftDivRings} material={champagneSilverMaterial} />

        {/* Central Luminous Energy Core inside the light canyon */}
        <mesh position={[0, 40.5, 0]} material={blueGlowMaterial}>
          <boxGeometry args={[1.4, 24.5, 1.4]} />
        </mesh>

        {/* Structural Cross-Bracing Sky-Rings binding the four shafts */}
        {[34, 41, 48].map((yPos, idx) => (
          <group key={`quad-sky-ring-${idx}`} position={[0, yPos, 0]}>
            <mesh material={softSilverMaterial}>
              <cylinderGeometry args={[3.4, 3.4, 0.8, 8]} />
            </mesh>
            <mesh position={[0, 0, 0]} material={cyanGlowMaterial}>
              <cylinderGeometry args={[3.45, 3.45, 0.18, 8]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ─────────────────────────────────────────────────────────────
          LEVEL 5: ARCHITECTURAL CROWN, ROTATING HALOS & SPIRE (Y: 53.0 to 68.0)
      ────────────────────────────────────────────────────────────── */}
      <group name="monumental-crown" position={[0, 53.5, 0]}>
        {/* Crown Podium Platform with mechanical louvers */}
        <mesh position={[0, 0.8, 0]} material={pearlWhiteMaterial}>
          <cylinderGeometry args={[3.0, 3.6, 1.6, 16]} />
        </mesh>
        <mesh position={[0, 0.8, 0]} material={brushedAlloyMaterial}>
          <cylinderGeometry args={[3.05, 3.05, 0.4, 16]} />
        </mesh>

        {/* Primary Segmented Architectural Crown Halo (Smooth 32-segment circular curvature) */}
        <group ref={crownRingRef} position={[0, 3.6, 0]}>
          <mesh material={champagneSilverMaterial}>
            <torusGeometry args={[3.4, 0.38, 16, 32]} />
          </mesh>
          {Array.from({ length: 8 }).map((_, idx) => {
            const ang = (idx * Math.PI * 2) / 8;
            return (
              <mesh
                key={`crown-fin-${idx}`}
                position={[Math.cos(ang) * 3.4, 0.35, Math.sin(ang) * 3.4]}
                rotation={[0, -ang, 0]}
                material={cyanGlowMaterial}
              >
                <boxGeometry args={[0.2, 0.9, 0.45]} />
              </mesh>
            );
          })}
        </group>

        {/* Secondary Inner Counter-Rotating Halo (Smooth 24-segment curvature) */}
        <group ref={secondaryRingRef} position={[0, 3.6, 0]}>
          <mesh material={titaniumStructuralMaterial}>
            <torusGeometry args={[2.2, 0.22, 12, 24]} />
          </mesh>
          <mesh material={blueGlowMaterial}>
            <torusGeometry args={[2.22, 0.08, 12, 24]} />
          </mesh>
        </group>

        {/* Floating Pulsing Quantum Energy Beacon Core */}
        <mesh ref={crownBeaconRef} position={[0, 3.6, 0]} material={cyanGlowMaterial}>
          <octahedronGeometry args={[1.4, 1]} />
        </mesh>

        {/* Inner Luminous Core */}
        <mesh position={[0, 3.6, 0]} material={blueGlowMaterial}>
          <icosahedronGeometry args={[0.85, 1]} />
        </mesh>

        {/* Soaring High-Altitude Telemetry Spire Needle */}
        <group name="telemetry-needle" position={[0, 5.5, 0]}>
          <mesh position={[0, 3.5, 0]} material={titaniumStructuralMaterial}>
            <cylinderGeometry args={[0.35, 0.75, 7.0, 16]} />
          </mesh>
          <mesh position={[0, 5.5, 0]} material={metalExoskeletonMaterial}>
            <cylinderGeometry args={[0.8, 0.8, 0.6, 16]} />
          </mesh>
          <mesh position={[0, 5.5, 0]} material={cyanGlowMaterial}>
            <cylinderGeometry args={[0.82, 0.82, 0.1, 16]} />
          </mesh>

          <mesh position={[0, 7.5, 0]} material={cyanGlowMaterial}>
            <cylinderGeometry args={[0.6, 0.6, 0.35, 16]} />
          </mesh>

          <mesh position={[0, 11.0, 0]} material={titaniumStructuralMaterial}>
            <cylinderGeometry args={[0.08, 0.28, 7.0, 16]} />
          </mesh>

          {/* Apex Air Navigation Strobe Beacon Light */}
          <mesh ref={apexStrobeRef} position={[0, 14.6, 0]} material={redBeaconMaterial}>
            <sphereGeometry args={[0.38, 16, 16]} />
          </mesh>
          <mesh position={[0, 14.6, 0]} material={orangeGlowMaterial}>
            <sphereGeometry args={[0.22, 12, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
