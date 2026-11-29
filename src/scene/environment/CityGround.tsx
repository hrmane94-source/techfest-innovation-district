import { useMemo } from 'react';
import * as THREE from 'three';
import {
  groundBaseMaterial,
  districtPlatformMaterial,
  platformBorderMaterial,
  softSilverMaterial,
  pearlWhiteMaterial,
  campusLawnMaterial,
  campusWoodBenchMaterial,
  soilBedMaterial,
  treeBarkMaterial,
  naturalFoliagePrimaryMaterial,
  naturalFoliageSecondaryMaterial,
  naturalFoliageAccentMaterial,
  warmGlowMaterial,
  sandstoneMaterial,
  warmBeigeMaterial,
  creamStoneMaterial,
  warmStoneMaterial,
  teakTimberMaterial,
  floweringLavenderMaterial,
  floweringMagentaMaterial,
  floweringGoldMaterial,
  warmPlazaPavingMaterial,
} from '../materials';
import { useDistrict, useGraphicsQuality } from '../../context';
import type { DistrictId } from '../../types/district';

/**
 * CityGround — Interconnected Futuristic University Campus Grounds (M9 Structural Integrity)
 *
 * Strict Physical Elevation Hierarchy:
 * - Layer 0: Panoramic Horizon Apron (y_top = -0.04) & 460m Master Terrain Bed (y_top = 0.00)
 * - Layer 1: Sculpted Earth Berms seated into turf (y_base = -0.15) strictly in open greenbelts
 * - Layer 2: Ground-level Lawns (y = 0.00..0.14) & Curbs (y = 0.00..0.09)
 * - Layer 3: Ground-level Concourses (y = 0.00..0.08) & Garden Paths (y = 0.00..0.06)
 * - Layer 4: District & Research Podiums (y = 0.00..0.90, perimeter coping strictly below top at 0.86)
 */
export function CityGround() {
  const { selectedDistrict, hoveredDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';

  // Non-overlapping District Podiums (zero overlap with roads or neighbor podiums)
  // Note: M8 outer facilities (convention, ai-center, startup-quarter, residential-village, applied-sciences)
  // render their own podium bases inside their respective architectural components to prevent coplanar duplication.
  const districtPlatforms = useMemo(
    () => [
      // ── DISTRICT C (Advanced Research Institutes - Inner 4 Quadrants, Z clears E-W Road) ──
      { id: 'ai-platform', districtId: 'ai' as DistrictId, pos: [-24, 0.45, -20] as const, size: [34, 0.9, 30] as const, color: '#246BFD', mat: districtPlatformMaterial, borderMat: platformBorderMaterial },
      { id: 'robotics-platform', districtId: 'robotics' as DistrictId, pos: [24, 0.45, -20] as const, size: [34, 0.9, 30] as const, color: '#FF9B54', mat: districtPlatformMaterial, borderMat: platformBorderMaterial },
      { id: 'aerospace-platform', districtId: 'aerospace' as DistrictId, pos: [-24, 0.45, 22] as const, size: [34, 0.9, 32] as const, color: '#39DDF4', mat: districtPlatformMaterial, borderMat: platformBorderMaterial },
      { id: 'cybersecurity-platform', districtId: 'cyber' as DistrictId, pos: [21, 0.45, 22] as const, size: [26, 0.9, 30] as const, color: '#246BFD', mat: districtPlatformMaterial, borderMat: platformBorderMaterial },

      // ── UNIVERSITY CENTRAL LIBRARY PODIUM (West Promenade Terminus) ──
      { id: 'library-platform', districtId: 'library' as DistrictId, pos: [-28, 0.45, 0] as const, size: [16, 0.9, 9.6] as const, color: '#38BDF8', mat: creamStoneMaterial, borderMat: warmPlazaPavingMaterial },

      // ── DISTRICT B (Academic District & Auditorium - strictly inside Mid Ring R=96m) ──
      { id: 'academic-platform', districtId: 'academic' as DistrictId, pos: [28, 0.45, -54] as const, size: [46, 0.9, 37] as const, color: '#C8644A', mat: sandstoneMaterial, borderMat: warmPlazaPavingMaterial },

      // ── DISTRICT D (Student Life & Residential District - East, South of E-W road, inside R=96m) ──
      { id: 'student-life-platform', districtId: 'student-life' as DistrictId, pos: [58, 0.45, 28] as const, size: [42, 0.9, 40] as const, color: '#F59E0B', mat: warmBeigeMaterial, borderMat: teakTimberMaterial },

      // ── DISTRICT E (Knowledge & Incubation District - West, South of E-W road, inside R=96m) ──
      { id: 'knowledge-platform', districtId: 'knowledge' as DistrictId, pos: [-60, 0.45, 27] as const, size: [36, 0.9, 38] as const, color: '#0D9488', mat: creamStoneMaterial, borderMat: warmPlazaPavingMaterial },

      // ── DISTRICT F (Sports Complex Arena Podium Only - keeps Lake & Courts unburied at Y=0!) ──
      { id: 'recreation-platform', districtId: 'recreation' as DistrictId, pos: [30, 0.45, 73] as const, size: [24, 0.9, 18] as const, color: '#10B981', mat: warmStoneMaterial, borderMat: warmPlazaPavingMaterial },
    ],
    []
  );

  // Rolling Parkland Earth Berms (seated below y=0 at y=-0.15, strictly clear of all roads, buildings, stadium, & wetlands)
  const campusEarthBerms = useMemo(
    () => [
      // Open Park Pockets inside Mid-to-Outer Greenbelt Ring (R = 102m..175m)
      { pos: [66, -0.15, -138] as const, scale: [18, 1.9, 14] as const, rot: 0.25 },
      { pos: [-75, -0.15, -138] as const, scale: [18, 1.9, 14] as const, rot: -0.25 },
      { pos: [120, -0.15, -42] as const, scale: [18, 1.8, 18] as const, rot: 0.2 },
      { pos: [-120, -0.15, -24] as const, scale: [15, 1.6, 12] as const, rot: -0.15 },
      { pos: [108, -0.15, 92] as const, scale: [20, 2.0, 16] as const, rot: 0.4 },
      { pos: [-92, -0.15, 112] as const, scale: [20, 2.0, 16] as const, rot: -0.4 },

      // Outer Perimeter Framing Hills (strictly outside R = 192m Outer Parkway)
      { pos: [152, -0.2, -152] as const, scale: [30, 2.5, 26] as const, rot: 0.4 },
      { pos: [-152, -0.2, -152] as const, scale: [30, 2.5, 26] as const, rot: -0.4 },
      { pos: [155, -0.2, 150] as const, scale: [32, 2.6, 26] as const, rot: 0.5 },
      { pos: [-155, -0.2, 150] as const, scale: [32, 2.6, 26] as const, rot: -0.5 },
    ],
    []
  );

  // Ground-Level Stone Garden Paths (clear of R=96m & R=186m roads and buildings, seated cleanly at y=0..0.06)
  const secondaryGardenPaths = useMemo(
    () => [
      { pos: [-10, 0.03, 52] as const, size: [2.4, 0.06, 18] as const, rot: 0.25 },
      { pos: [18, 0.03, 46] as const, size: [2.4, 0.06, 14] as const, rot: -0.3 },
      { pos: [44, 0.03, -28] as const, size: [2.2, 0.06, 16] as const, rot: 0.5 },
      { pos: [-44, 0.03, -28] as const, size: [2.2, 0.06, 16] as const, rot: -0.5 },
      { pos: [-8, 0.03, 114] as const, size: [12, 0.06, 2.4] as const, rot: 0.1 },
      { pos: [16, 0.03, 118] as const, size: [18, 0.06, 2.4] as const, rot: -0.1 },
    ],
    []
  );

  // Elevated Inner Axial/Diagonal Connectors (y=0..0.88 matching podiums) & Ground Concourses (y=0..0.08)
  const campusConcourses = useMemo(
    () => [
      // Elevated Connectors inside Inner Pedestrian Core (y = 0.44, height = 0.88 -> top 0.88)
      { pos: [-14.5, 0.44, -12.5] as const, size: [7.0, 0.88, 8.5] as const, rot: 0.65 },
      { pos: [14.5, 0.44, -12.5] as const, size: [7.0, 0.88, 8.5] as const, rot: -0.65 },
      { pos: [-14.5, 0.44, 13.5] as const, size: [7.0, 0.88, 8.5] as const, rot: -0.65 },
      { pos: [14.5, 0.44, 13.5] as const, size: [7.0, 0.88, 8.5] as const, rot: 0.65 },

      // Concourse: Core to Academic Platform (Bridge Gap Z[-39..-35.5])
      { pos: [16, 0.44, -36] as const, size: [6.0, 0.88, 8.0] as const, rot: -0.35 },
      // Concourse: Core to Student Life (X[32..39])
      { pos: [36, 0.44, 22] as const, size: [8.0, 0.88, 6.0] as const, rot: 0.2 },
      // Concourse: Core to Knowledge District (X[-45..-37])
      { pos: [-41, 0.44, 24] as const, size: [8.0, 0.88, 6.0] as const, rot: -0.15 },

      // Ground-Level Master Plan Pedestrian Boulevards (strictly outside roads & stopping flush at plazas)
      // North Link from Mid Ring R=99 to Convention Expo Plaza edge Z=-103
      { pos: [-10, 0.03, -101] as const, size: [7.5, 0.06, 4.5] as const, rot: 0 },
      // West Promenade connecting Knowledge/Startup to AI Centre (strictly outside R=99..110)
      { pos: [-112, 0.03, -24] as const, size: [7.5, 0.06, 42] as const, rot: 0 },
      // East Promenade connecting Student Village & Sports Stadium (outside R=99m)
      { pos: [108, 0.03, 76] as const, size: [7.5, 0.06, 36] as const, rot: 0.55 },
      // South Sports Link to Botanical/Stadium (clear of R=99m ring road)
      { pos: [20, 0.03, 114] as const, size: [18.0, 0.06, 6.0] as const, rot: 0 },
    ],
    []
  );

  // Campus Landscaped Green Lawns (Ground-level y=0.07 height 0.14 -> top 0.14, STRICTLY clear of roads & buildings)
  const campusGreenLawns = useMemo(
    () => [
      // Open Park Lawns surrounding Mid Campus
      { pos: [46, 0.07, -14] as const, size: [10, 0.14, 14] as const },
      { pos: [-48, 0.07, -14] as const, size: [10, 0.14, 14] as const },
      { pos: [-18, 0.07, 46] as const, size: [14, 0.14, 8] as const },
      { pos: [12, 0.07, -50] as const, size: [10, 0.14, 14] as const },
      { pos: [-38, 0.07, -56] as const, size: [18, 0.14, 16] as const },
      { pos: [66, 0.07, -20] as const, size: [14, 0.14, 22] as const },
    ],
    []
  );

  // Trees with Solid 3D Circular Teak Study Benches (seated strictly on verified open plazas/podiums/ground)
  const campusTreesWithBenches = useMemo(
    () => [
      // Ground-Level Green Parks (y = 0.0)
      [46, 0.0, -18] as const,
      [46, 0.0, -10] as const,
      [-48, 0.0, -18] as const,
      [-48, 0.0, -10] as const,
      [-18, 0.0, 46] as const,
      [12, 0.0, -48] as const,
      [-38, 0.0, -56] as const,
      [66, 0.0, -16] as const,
      [66, 0.0, -26] as const,
      [-18, 0.0, -52] as const,
      [14, 0.0, 44] as const,

      // Podium-Level Courtyards (y = 0.90) — Verified inside respective platform surfaces
      [-37, 0.9, -8] as const,   // AI District Courtyard West
      [37, 0.9, -8] as const,    // Robotics District Corner East
      [-11, 0.9, -11] as const,  // Central Plaza Approach NW (outside steps)
      [11, 0.9, -11] as const,   // Central Plaza Approach NE
    ],
    []
  );

  // Natural Park & Lakeside Tree Groves (Free-standing in turf at y = 0.0)
  const naturalParkTrees = useMemo(
    () => [
      // Lakeside perimeter grove (strictly outside water [-23..15, 51..73] and R=96m ring)
      [-30, 0.0, 56] as const,
      [-28, 0.0, 68] as const,
      [-6, 0.0, 82] as const,
      [16, 0.0, 80] as const,
      // Academic North Quad buffer trees (strictly outside auditorium & Mid Ring)
      [12, 0.0, -80] as const,
      [36, 0.0, -80] as const,
      [-14, 0.0, -78] as const,
      // Knowledge & Startup greenbelt grove
      [-86, 0.0, 24] as const,
      [-84, 0.0, 40] as const,
      [-66, 0.0, 54] as const,
      // Student Life East greenbelt grove
      [84, 0.0, 20] as const,
      [84, 0.0, 36] as const,
      [66, 0.0, 56] as const,
    ],
    []
  );

  // Perimeter Woodland Belt & Tall Sentinel Trees (grounded cleanly at y = 0.0 inside open parkland)
  const perimeterWoodlandTrees = useMemo(
    () => [
      // Outer North & Northeast Parkland (outside R=99, inside R=182, clear of facilities & roads)
      [48, 0.0, -130] as const,
      [60, 0.0, -148] as const,
      [-62, 0.0, -125] as const,
      [-80, 0.0, -148] as const,
      [-112, 0.0, -122] as const,
      // Outer South Parkland
      [-12, 0.0, 146] as const,
      [10, 0.0, 152] as const,
      [92, 0.0, 118] as const,
      [-68, 0.0, 128] as const,
      // East Buffer
      [112, 0.0, -18] as const,
      [128, 0.0, -56] as const,
      [118, 0.0, 74] as const,
      // West Buffer
      [-112, 0.0, -18] as const,
      [-126, 0.0, -40] as const,
      [-104, 0.0, 84] as const,
    ],
    []
  );

  // Botanical Flower Beds (grounded cleanly at y = 0.09 on ground turf, zero Z-fighting)
  const campusFlowerBeds = useMemo(
    () => [
      { pos: [12, 0.09, -62] as const, size: [6, 0.18, 2.2] as const, mat: floweringMagentaMaterial },
      { pos: [-16, 0.09, -48] as const, size: [8, 0.18, 2.2] as const, mat: floweringGoldMaterial },
      { pos: [48, 0.09, 54] as const, size: [10, 0.18, 2.4] as const, mat: floweringLavenderMaterial },
      { pos: [-48, 0.09, 54] as const, size: [10, 0.18, 2.4] as const, mat: floweringMagentaMaterial },
      { pos: [-12, 0.09, 80] as const, size: [14, 0.18, 2.0] as const, mat: floweringLavenderMaterial },
      { pos: [12, 0.09, 80] as const, size: [10, 0.18, 2.0] as const, mat: floweringGoldMaterial },
    ],
    []
  );

  return (
    <group name="city-ground">
      {/* ── 1. UNIFIED CAMPUS GROUND HIERARCHY (ZERO DUPLICATE/COPLANAR PLANES) ── */}
      {/* Master 460m x 460m Campus Terrain Bed (top = 0.00, bottom = -1.20) */}
      <mesh position={[0, -0.6, 0]} material={groundBaseMaterial} receiveShadow>
        <boxGeometry args={[460, 1.2, 460]} />
      </mesh>

      {/* Subtle Campus Architectural Boundary Curb Framing the 460m Square */}
      <mesh position={[0, -0.02, 230.2]} material={softSilverMaterial} receiveShadow>
        <boxGeometry args={[461.2, 0.18, 0.6]} />
      </mesh>
      <mesh position={[0, -0.02, -230.2]} material={softSilverMaterial} receiveShadow>
        <boxGeometry args={[461.2, 0.18, 0.6]} />
      </mesh>
      <mesh position={[230.2, -0.02, 0]} material={softSilverMaterial} receiveShadow>
        <boxGeometry args={[0.6, 0.18, 461.2]} />
      </mesh>
      <mesh position={[-230.2, -0.02, 0]} material={softSilverMaterial} receiveShadow>
        <boxGeometry args={[0.6, 0.18, 461.2]} />
      </mesh>

      {/* Vast Panoramic Outer Landscape Horizon Disk (top = -0.04, smoothly below campus bed) */}
      <mesh position={[0, -0.64, 0]} material={campusLawnMaterial} receiveShadow>
        <cylinderGeometry args={[520, 560, 1.2, 64]} />
      </mesh>

      {/* ── 1B. NATURAL SCULPTED EARTH BERMS IN OPEN PARKLAND POCKETS ── */}
      <group name="campus-earth-berms">
        {campusEarthBerms.map((berm, bIdx) => (
          <mesh
            key={`earth-berm-${bIdx}`}
            position={[berm.pos[0], berm.pos[1], berm.pos[2]]}
            scale={[berm.scale[0], berm.scale[1], berm.scale[2]]}
            rotation={[0, berm.rot, 0]}
            material={campusLawnMaterial}
            receiveShadow
          >
            <sphereGeometry args={[1, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
        ))}
      </group>

      {/* ── 1C. SECONDARY CURVED GARDEN PATHWAYS ── */}
      <group name="secondary-garden-paths">
        {secondaryGardenPaths.map((path, pIdx) => (
          <mesh
            key={`garden-path-${pIdx}`}
            position={[path.pos[0], path.pos[1], path.pos[2]]}
            rotation={[0, path.rot, 0]}
            material={warmPlazaPavingMaterial}
            receiveShadow
          >
            <boxGeometry args={[path.size[0], path.size[1], path.size[2]]} />
          </mesh>
        ))}
      </group>

      {/* ── 2. NON-OVERLAPPING DISTRICT PODIUMS WITH STEPPED COPING BELOW DECK TOP ── */}
      {districtPlatforms.map((plat) => {
        const isActive = selectedDistrict === plat.districtId;
        const isHovered = hoveredDistrict === plat.districtId;

        return (
          <group key={plat.id} position={[plat.pos[0], plat.pos[1], plat.pos[2]]}>
            {/* Main platform slab (top at +0.45 -> world Y = 0.90) */}
            <mesh material={plat.mat} receiveShadow castShadow>
              <boxGeometry args={[plat.size[0], plat.size[1], plat.size[2]]} />
            </mesh>

            {/* Lower Stepped Plinth Skirt & Reveal (strictly below deck top: top = +0.42 < +0.45) */}
            <mesh
              position={[0, plat.size[1] / 2 - 0.08, 0]}
              material={plat.borderMat}
              receiveShadow
            >
              <boxGeometry args={[plat.size[0] + 0.35, 0.1, plat.size[2] + 0.35]} />
            </mesh>
            <mesh
              position={[0, -plat.size[1] / 2 + 0.04, 0]}
              material={softSilverMaterial}
            >
              <boxGeometry args={[plat.size[0] + 0.25, 0.08, plat.size[2] + 0.25]} />
            </mesh>

            {/* Perimeter edge highlight */}
            <lineSegments position={[0, plat.size[1] / 2 + 0.01, 0]}>
              <edgesGeometry
                args={[new THREE.BoxGeometry(plat.size[0] + 0.04, 0.02, plat.size[2] + 0.04)]}
              />
              <lineBasicMaterial
                color={isActive ? plat.color : '#60A5FA'}
                transparent
                opacity={isActive ? 0.95 : isHovered ? 0.75 : 0.22}
              />
            </lineSegments>
          </group>
        );
      })}

      {/* ── 3. CONTINUOUS PEDESTRIAN CONCOURSES (PAVERS ON TOP, CURB REVEAL BELOW) ── */}
      {campusConcourses.map((concourse, idx) => (
        <group
          key={`campus-concourse-${idx}`}
          position={[concourse.pos[0], concourse.pos[1], concourse.pos[2]]}
          rotation={[0, concourse.rot, 0]}
        >
          {/* Main Paver Surface */}
          <mesh material={warmPlazaPavingMaterial} receiveShadow>
            <boxGeometry args={[concourse.size[0], concourse.size[1], concourse.size[2]]} />
          </mesh>
          {/* Outer Curb Reveal (positioned STRICTLY BELOW top surface so pavers remain exposed) */}
          <mesh position={[0, concourse.size[1] / 2 - 0.03, 0]} material={softSilverMaterial}>
            <boxGeometry args={[concourse.size[0] + 0.2, 0.04, concourse.size[2] + 0.2]} />
          </mesh>
          {/* Sandstone Center Runner slightly proud on top */}
          <mesh position={[0, concourse.size[1] / 2 + 0.01, 0]} material={sandstoneMaterial} receiveShadow>
            <boxGeometry args={[Math.max(0.25, concourse.size[0] - 0.8), 0.02, Math.max(0.25, Math.min(0.45, concourse.size[2] - 0.8))]} />
          </mesh>
        </group>
      ))}

      {/* ── 4. COLORFUL BOTANICAL FLOWER BEDS (CURB BELOW SOIL/BLOOM TOP) ── */}
      <group name="campus-flower-beds">
        {campusFlowerBeds.map((bed, idx) => (
          <group key={`flower-bed-${idx}`} position={[bed.pos[0], bed.pos[1], bed.pos[2]]}>
            {/* Retaining Stone Curb (strictly lower: Y [-0.09..+0.03]) */}
            <mesh position={[0, -0.03, 0]} material={warmPlazaPavingMaterial} receiveShadow>
              <boxGeometry args={[bed.size[0] + 0.28, 0.12, bed.size[2] + 0.28]} />
            </mesh>
            {/* Bloom Mass Proud Above Curb (Y [-0.07..+0.11]) */}
            <mesh position={[0, 0.02, 0]} material={bed.mat} receiveShadow castShadow={shouldCastShadow}>
              <boxGeometry args={[bed.size[0], bed.size[1], bed.size[2]]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ── 5. CAMPUS GREEN LAWNS & COURTYARDS (CURB STRICTLY BELOW TURF TOP) ── */}
      <group name="campus-green-lawns">
        {campusGreenLawns.map((lawn, idx) => (
          <group key={`campus-lawn-${idx}`} position={[lawn.pos[0], lawn.pos[1], lawn.pos[2]]}>
            {/* Precast Border Curb (strictly lower: top is +0.03 while turf top is +0.07) */}
            <mesh position={[0, -0.02, 0]} material={softSilverMaterial} receiveShadow>
              <boxGeometry args={[lawn.size[0] + 0.35, 0.1, lawn.size[2] + 0.35]} />
            </mesh>
            {/* Green Turf Pad Proud Above Curb */}
            <mesh material={campusLawnMaterial} receiveShadow={settings.shadows}>
              <boxGeometry args={[lawn.size[0], lawn.size[1], lawn.size[2]]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ── 6. ARCHITECTURAL PLAZA TREES, PLANTERS & SOLID HORIZONTAL BENCHES ── */}
      <group name="campus-trees-and-commons">
        {campusTreesWithBenches.map((pos, idx) => {
          const treeScale = 0.9 + ((idx * 7) % 5) * 0.06;
          return (
            <group key={`campus-tree-node-${idx}`} position={[pos[0], pos[1], pos[2]]} scale={[treeScale, treeScale, treeScale]}>
              {/* Precast Concrete Circular Planter Base */}
              <mesh material={pearlWhiteMaterial} position={[0, 0.28, 0]} receiveShadow castShadow={shouldCastShadow}>
                <cylinderGeometry args={[1.65, 1.85, 0.56, 16]} />
              </mesh>
              {/* Rich Potting Soil Bed */}
              <mesh material={soilBedMaterial} position={[0, 0.54, 0]}>
                <cylinderGeometry args={[1.5, 1.5, 0.08, 16]} />
              </mesh>

              {/* Solid 3D Circular Teak Wood Bench Seat (Horizontal Torus Ring!) */}
              <mesh
                material={campusWoodBenchMaterial}
                position={[0, 0.34, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[1, 1, 0.28]}
                castShadow={shouldCastShadow}
                receiveShadow
              >
                <torusGeometry args={[2.15, 0.28, 8, 20]} />
              </mesh>
              {/* Bench Support Pedestal Ring */}
              <mesh material={softSilverMaterial} position={[0, 0.16, 0]}>
                <cylinderGeometry args={[1.95, 1.95, 0.32, 16, 1, true]} />
              </mesh>

              {/* Natural Tree Trunk with Bark Texture */}
              <mesh position={[0, 1.5, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
                <cylinderGeometry args={[0.14, 0.24, 2.6, 8]} />
              </mesh>

              {/* Multi-Lobed Natural Botanical Canopy */}
              <group position={[0, 3.2, 0]}>
                <mesh material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[1.35, 16, 14]} />
                </mesh>
                <mesh position={[0.55, -0.35, 0.45]} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[1.05, 14, 12]} />
                </mesh>
                <mesh position={[-0.5, -0.25, -0.45]} material={naturalFoliageAccentMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[0.95, 14, 12]} />
                </mesh>
                <mesh position={[-0.45, 0.45, 0.35]} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[0.85, 12, 10]} />
                </mesh>
                <mesh position={[0.15, 0.95, -0.1]} material={naturalFoliageAccentMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[0.75, 12, 10]} />
                </mesh>
              </group>

              {/* Low Evergreen Shrubs in Soil Bed */}
              {[-0.85, 0, 0.85].map((sx, sIdx) => (
                <mesh key={`shrub-${sIdx}`} position={[sx * 0.9, 0.62, ((sIdx % 2) - 0.5) * 0.9]} material={naturalFoliageSecondaryMaterial}>
                  <sphereGeometry args={[0.26, 10, 8]} />
                </mesh>
              ))}

              {/* Subtle Ground Accent Strip (Properly Oriented Horizontal) */}
              <mesh material={warmGlowMaterial} position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.75, 1.85, 16]} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* ── 7. NATURAL PARK & LAKESIDE FREE-STANDING TREE GROVES ── */}
      <group name="natural-campus-park-trees">
        {naturalParkTrees.map((pos, idx) => {
          const pScale = 0.95 + ((idx * 3) % 4) * 0.12;
          return (
            <group key={`park-tree-${idx}`} position={[pos[0], pos[1], pos[2]]} scale={[pScale, pScale, pScale]}>
              {/* Root Mound seated cleanly on ground y=0 */}
              <mesh position={[0, 0.08, 0]} material={soilBedMaterial}>
                <cylinderGeometry args={[0.8, 1.15, 0.16, 10]} />
              </mesh>
              {/* Natural Organic Trunk */}
              <mesh position={[0, 1.6, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
                <cylinderGeometry args={[0.15, 0.28, 3.0, 8]} />
              </mesh>
              {/* Lush Multi-Tiered Foliage Canopy */}
              <group position={[0, 3.4, 0]}>
                <mesh material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[1.5, 16, 14]} />
                </mesh>
                <mesh position={[0.7, -0.4, 0.4]} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[1.15, 14, 12]} />
                </mesh>
                <mesh position={[-0.6, -0.3, -0.5]} material={naturalFoliageAccentMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[1.05, 14, 12]} />
                </mesh>
                <mesh position={[0.2, 0.85, 0.2]} material={naturalFoliageAccentMaterial} castShadow={shouldCastShadow}>
                  <sphereGeometry args={[0.85, 12, 10]} />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>

      {/* ── 8. PERIMETER WOODLAND BELT & TALL SENTINEL TREES ── */}
      <group name="perimeter-woodland-trees">
        {perimeterWoodlandTrees.map((pos, idx) => {
          const wScale = 1.25 + ((idx * 5) % 4) * 0.18;
          const isColumnar = idx % 2 === 0;

          return (
            <group key={`woodland-tree-${idx}`} position={[pos[0], pos[1], pos[2]]} scale={[wScale, wScale, wScale]}>
              {/* Root Mound seated cleanly on ground */}
              <mesh position={[0, 0.1, 0]} material={soilBedMaterial}>
                <cylinderGeometry args={[1.0, 1.5, 0.2, 12]} />
              </mesh>
              {/* Sturdy Trunk */}
              <mesh position={[0, 2.2, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
                <cylinderGeometry args={[0.18, 0.36, 4.2, 10]} />
              </mesh>
              {isColumnar ? (
                <group position={[0, 5.0, 0]}>
                  <mesh material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
                    <coneGeometry args={[1.2, 5.5, 16]} />
                  </mesh>
                  <mesh position={[0, -0.8, 0]} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
                    <coneGeometry args={[1.4, 4.5, 16]} />
                  </mesh>
                </group>
              ) : (
                <group position={[0, 4.6, 0]}>
                  <mesh material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
                    <dodecahedronGeometry args={[2.0, 1]} />
                  </mesh>
                  <mesh position={[0.6, 0.8, 0.4]} material={naturalFoliageAccentMaterial} castShadow={shouldCastShadow}>
                    <dodecahedronGeometry args={[1.4, 1]} />
                  </mesh>
                </group>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

export default CityGround;
