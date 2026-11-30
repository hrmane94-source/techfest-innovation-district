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
import {
  InstancedBoxes,
  InstancedCylinders,
  InstancedSpheres,
  type BoxInstanceItem,
  type CylinderInstanceItem,
  type SphereInstanceItem,
} from '../utils/InstancedPrimitives';
import { UNIT_CONE_GEO_10, UNIT_DODECA_GEO_1 } from '../utils/unitGeometries';
import { useDistrict, useGraphicsQuality } from '../../context';
import type { DistrictId } from '../../types/district';

const BERM_HEMISPHERE_GEO = new THREE.SphereGeometry(1, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2);
const PLANTER_CYL_GEO = new THREE.CylinderGeometry(1.65, 1.85, 0.56, 12);
const BENCH_TORUS_GEO = new THREE.TorusGeometry(2.15, 0.28, 7, 16);
const BENCH_PEDESTAL_GEO = new THREE.CylinderGeometry(1.95, 1.95, 0.32, 12, 1, true);
const PLANTER_RING_GEO = new THREE.RingGeometry(1.75, 1.85, 14);
const PARK_MOUND_GEO = new THREE.CylinderGeometry(0.8, 1.15, 0.16, 8);

/**
 * CityGround — Interconnected Futuristic University Campus Grounds (M10 Instanced & Leak-Free)
 *
 * Strict Physical Elevation Hierarchy:
 * - Layer 0: Panoramic Horizon Apron (y_top = -0.04) & 460m Master Terrain Bed (y_top = 0.00)
 * - Layer 1: Sculpted Earth Berms seated into turf (y_base = -0.15) strictly in open greenbelts
 * - Layer 2: Ground-level Lawns (y = 0.00..0.14) & Curbs (y = 0.00..0.09)
 * - Layer 3: Ground-level Concourses (y = 0.00..0.08) & Garden Paths (y = 0.00..0.06)
 * - Layer 4: District & Research Podiums (y = 0.00..0.90, perimeter coping strictly below top at 0.86)
 */
export function CityGround() {
  const { selectedDistrict } = useDistrict();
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

  // Precomputed batched instancing arrays (replaces 420+ individual meshes with ~18 InstancedMesh draw calls)
  const batchedGround = useMemo(() => {
    const boundaryCurbs: BoxInstanceItem[] = [
      { pos: [0, -0.02, 230.2], size: [461.2, 0.18, 0.6] },
      { pos: [0, -0.02, -230.2], size: [461.2, 0.18, 0.6] },
      { pos: [230.2, -0.02, 0], size: [0.6, 0.18, 461.2] },
      { pos: [-230.2, -0.02, 0], size: [0.6, 0.18, 461.2] },
    ];

    const berms: SphereInstanceItem[] = campusEarthBerms.map((b) => ({
      pos: b.pos,
      radius: 1,
      scale: b.scale,
    }));

    const paverBoxes: BoxInstanceItem[] = [
      ...secondaryGardenPaths.map((p) => ({ pos: p.pos, size: p.size, rot: [0, p.rot, 0] as const })),
      ...campusConcourses.map((c) => ({ pos: c.pos, size: c.size, rot: [0, c.rot, 0] as const })),
      ...campusFlowerBeds.map((f) => ({
        pos: [f.pos[0], f.pos[1] - 0.03, f.pos[2]] as const,
        size: [f.size[0] + 0.28, 0.12, f.size[2] + 0.28] as const,
      })),
    ];

    const silverCurbs: BoxInstanceItem[] = [
      ...boundaryCurbs,
      ...campusConcourses.map((c) => ({
        pos: [c.pos[0], c.pos[1] + c.size[1] / 2 - 0.03, c.pos[2]] as const,
        size: [c.size[0] + 0.2, 0.04, c.size[2] + 0.2] as const,
        rot: [0, c.rot, 0] as const,
      })),
      ...campusGreenLawns.map((l) => ({
        pos: [l.pos[0], l.pos[1] - 0.02, l.pos[2]] as const,
        size: [l.size[0] + 0.35, 0.1, l.size[2] + 0.35] as const,
      })),
    ];

    const sandstoneRunners: BoxInstanceItem[] = campusConcourses.map((c) => ({
      pos: [c.pos[0], c.pos[1] + c.size[1] / 2 + 0.01, c.pos[2]] as const,
      size: [Math.max(0.25, c.size[0] - 0.8), 0.02, Math.max(0.25, Math.min(0.45, c.size[2] - 0.8))] as const,
      rot: [0, c.rot, 0] as const,
    }));

    const greenLawns: BoxInstanceItem[] = campusGreenLawns.map((l) => ({
      pos: l.pos,
      size: l.size,
    }));

    const planterBases: SphereInstanceItem[] = [];
    const soilDisks: CylinderInstanceItem[] = [];
    const benches: SphereInstanceItem[] = [];
    const benchPedestals: SphereInstanceItem[] = [];
    const accentRings: SphereInstanceItem[] = [];
    const treeTrunks: CylinderInstanceItem[] = [];
    const foliagePrimary: SphereInstanceItem[] = [];
    const foliageSecondary: SphereInstanceItem[] = [];
    const foliageAccent: SphereInstanceItem[] = [];
    const parkMounds: SphereInstanceItem[] = [];
    const woodlandConesPrimary: SphereInstanceItem[] = [];
    const woodlandConesSecondary: SphereInstanceItem[] = [];
    const woodlandDodecaSecondary: SphereInstanceItem[] = [];
    const woodlandDodecaAccent: SphereInstanceItem[] = [];

    campusTreesWithBenches.forEach((pos, idx) => {
      const s = 0.9 + ((idx * 7) % 5) * 0.06;
      const [px, py, pz] = pos;
      planterBases.push({ pos: [px, py + 0.28 * s, pz], radius: 1, scale: [s, s, s] });
      soilDisks.push({ pos: [px, py + 0.54 * s, pz], radius: 1.5 * s, height: 0.08 * s });
      benches.push({ pos: [px, py + 0.34 * s, pz], radius: 1, scale: [s, 0.28 * s, s] });
      benchPedestals.push({ pos: [px, py + 0.16 * s, pz], radius: 1, scale: [s, s, s] });
      accentRings.push({ pos: [px, py + 0.02 * s, pz], radius: 1, scale: [s, s, s] });
      treeTrunks.push({ pos: [px, py + 1.5 * s, pz], radius: 0.19 * s, height: 2.6 * s });

      const cy = py + 3.2 * s;
      foliagePrimary.push({ pos: [px, cy, pz], radius: 1.35 * s });
      foliageSecondary.push({ pos: [px + 0.55 * s, cy - 0.35 * s, pz + 0.45 * s], radius: 1.05 * s });
      foliageSecondary.push({ pos: [px - 0.45 * s, cy + 0.45 * s, pz + 0.35 * s], radius: 0.85 * s });
      foliageAccent.push({ pos: [px - 0.5 * s, cy - 0.25 * s, pz - 0.45 * s], radius: 0.95 * s });
      foliageAccent.push({ pos: [px + 0.15 * s, cy + 0.95 * s, pz - 0.1 * s], radius: 0.75 * s });

      [-0.85, 0, 0.85].forEach((sx, sIdx) => {
        foliageSecondary.push({
          pos: [px + sx * 0.9 * s, py + 0.62 * s, pz + ((sIdx % 2) - 0.5) * 0.9 * s],
          radius: 0.26 * s,
        });
      });
    });

    naturalParkTrees.forEach((pos, idx) => {
      const s = 0.95 + ((idx * 3) % 4) * 0.12;
      const [px, py, pz] = pos;
      parkMounds.push({ pos: [px, py + 0.08 * s, pz], radius: 1, scale: [s, s, s] });
      treeTrunks.push({ pos: [px, py + 1.6 * s, pz], radius: 0.21 * s, height: 3.0 * s });
      const cy = py + 3.4 * s;
      foliagePrimary.push({ pos: [px, cy, pz], radius: 1.5 * s });
      foliageSecondary.push({ pos: [px + 0.7 * s, cy - 0.4 * s, pz + 0.4 * s], radius: 1.15 * s });
      foliageAccent.push({ pos: [px - 0.6 * s, cy - 0.3 * s, pz - 0.5 * s], radius: 1.05 * s });
      foliageAccent.push({ pos: [px + 0.2 * s, cy + 0.85 * s, pz + 0.2 * s], radius: 0.85 * s });
    });

    perimeterWoodlandTrees.forEach((pos, idx) => {
      const s = 1.25 + ((idx * 5) % 4) * 0.18;
      const [px, py, pz] = pos;
      parkMounds.push({ pos: [px, py + 0.1 * s, pz], radius: 1.25 * s, scale: [1, 1.25, 1] });
      treeTrunks.push({ pos: [px, py + 2.2 * s, pz], radius: 0.26 * s, height: 4.2 * s });
      if (idx % 2 === 0) {
        woodlandConesPrimary.push({ pos: [px, py + 5.0 * s, pz], radius: 1, scale: [1.2 * s, 5.5 * s, 1.2 * s] });
        woodlandConesSecondary.push({ pos: [px, py + 4.2 * s, pz], radius: 1, scale: [1.4 * s, 4.5 * s, 1.4 * s] });
      } else {
        woodlandDodecaSecondary.push({ pos: [px, py + 4.6 * s, pz], radius: 2.0 * s });
        woodlandDodecaAccent.push({ pos: [px + 0.6 * s, py + 5.4 * s, pz + 0.4 * s], radius: 1.4 * s });
      }
    });

    return {
      berms,
      paverBoxes,
      silverCurbs,
      sandstoneRunners,
      greenLawns,
      planterBases,
      soilDisks,
      benches,
      benchPedestals,
      accentRings,
      treeTrunks,
      foliagePrimary,
      foliageSecondary,
      foliageAccent,
      parkMounds,
      woodlandConesPrimary,
      woodlandConesSecondary,
      woodlandDodecaSecondary,
      woodlandDodecaAccent,
    };
  }, [
    campusEarthBerms,
    secondaryGardenPaths,
    campusConcourses,
    campusFlowerBeds,
    campusGreenLawns,
    campusTreesWithBenches,
    naturalParkTrees,
    perimeterWoodlandTrees,
  ]);

  return (
    <group name="city-ground">
      {/* ── 1. UNIFIED CAMPUS GROUND HIERARCHY (ZERO DUPLICATE/COPLANAR PLANES) ── */}
      <mesh position={[0, -0.6, 0]} material={groundBaseMaterial} receiveShadow={settings.shadows}>
        <boxGeometry args={[460, 1.2, 460]} />
      </mesh>

      {/* Vast Panoramic Outer Landscape Horizon Disk */}
      <mesh position={[0, -0.64, 0]} material={campusLawnMaterial} receiveShadow={settings.shadows}>
        <cylinderGeometry args={[520, 560, 1.2, 48]} />
      </mesh>

      {/* Batched Berms, Concourses, Curbs, Paths, Runners, Lawns */}
      <InstancedSpheres items={batchedGround.berms} material={campusLawnMaterial} geometry={BERM_HEMISPHERE_GEO} receiveShadow={settings.shadows} />
      <InstancedBoxes items={batchedGround.paverBoxes} material={warmPlazaPavingMaterial} receiveShadow={settings.shadows} />
      <InstancedBoxes items={batchedGround.silverCurbs} material={softSilverMaterial} receiveShadow={settings.shadows} />
      <InstancedBoxes items={batchedGround.sandstoneRunners} material={sandstoneMaterial} receiveShadow={settings.shadows} />
      <InstancedBoxes items={batchedGround.greenLawns} material={campusLawnMaterial} receiveShadow={settings.shadows} />

      {/* ── 2. NON-OVERLAPPING DISTRICT PODIUMS (Leak-free borders) ── */}
      {districtPlatforms.map((plat) => {
        const isActive = selectedDistrict === plat.districtId;
        return (
          <group key={plat.id} position={[plat.pos[0], plat.pos[1], plat.pos[2]]}>
            <mesh material={plat.mat} receiveShadow={settings.shadows}>
              <boxGeometry args={[plat.size[0], plat.size[1], plat.size[2]]} />
            </mesh>
            <mesh position={[0, plat.size[1] / 2 - 0.08, 0]} material={plat.borderMat} receiveShadow={settings.shadows}>
              <boxGeometry args={[plat.size[0] + 0.35, 0.1, plat.size[2] + 0.35]} />
            </mesh>
            <mesh position={[0, -plat.size[1] / 2 + 0.04, 0]} material={softSilverMaterial}>
              <boxGeometry args={[plat.size[0] + 0.25, 0.08, plat.size[2] + 0.25]} />
            </mesh>
            {isActive && (
              <mesh position={[0, plat.size[1] / 2 + 0.02, 0]} material={warmGlowMaterial}>
                <boxGeometry args={[plat.size[0] + 0.08, 0.03, plat.size[2] + 0.08]} />
              </mesh>
            )}
          </group>
        );
      })}

      {/* ── 4. COLORFUL BOTANICAL FLOWER BEDS ── */}
      <group name="campus-flower-beds">
        {campusFlowerBeds.map((bed, idx) => (
          <mesh
            key={`flower-bed-${idx}`}
            position={[bed.pos[0], bed.pos[1] + 0.02, bed.pos[2]]}
            material={bed.mat}
            receiveShadow={settings.shadows}
          >
            <boxGeometry args={[bed.size[0], bed.size[1], bed.size[2]]} />
          </mesh>
        ))}
      </group>

      {/* ── 6–8. INSTANCED TREES, PLANTERS, BENCH RINGS & FOLIAGE (43 Trees -> 13 Draw Calls) ── */}
      <InstancedSpheres items={batchedGround.planterBases} material={pearlWhiteMaterial} geometry={PLANTER_CYL_GEO} castShadow={shouldCastShadow} receiveShadow={settings.shadows} />
      <InstancedCylinders items={batchedGround.soilDisks} material={soilBedMaterial} segments={12} />
      <InstancedSpheres items={batchedGround.benches} material={campusWoodBenchMaterial} geometry={BENCH_TORUS_GEO} castShadow={shouldCastShadow} receiveShadow={settings.shadows} />
      <InstancedSpheres items={batchedGround.benchPedestals} material={softSilverMaterial} geometry={BENCH_PEDESTAL_GEO} />
      <InstancedSpheres items={batchedGround.accentRings} material={warmGlowMaterial} geometry={PLANTER_RING_GEO} />
      <InstancedSpheres items={batchedGround.parkMounds} material={soilBedMaterial} geometry={PARK_MOUND_GEO} />
      <InstancedCylinders items={batchedGround.treeTrunks} material={treeBarkMaterial} segments={8} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.foliagePrimary} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.foliageSecondary} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.foliageAccent} material={naturalFoliageAccentMaterial} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.woodlandConesPrimary} material={naturalFoliagePrimaryMaterial} geometry={UNIT_CONE_GEO_10} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.woodlandConesSecondary} material={naturalFoliageSecondaryMaterial} geometry={UNIT_CONE_GEO_10} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.woodlandDodecaSecondary} material={naturalFoliageSecondaryMaterial} geometry={UNIT_DODECA_GEO_1} castShadow={shouldCastShadow} />
      <InstancedSpheres items={batchedGround.woodlandDodecaAccent} material={naturalFoliageAccentMaterial} geometry={UNIT_DODECA_GEO_1} castShadow={shouldCastShadow} />
    </group>
  );
}

export default CityGround;
