import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGraphicsQuality } from '../../context';
import {
  titaniumStructuralMaterial,
  darkTitaniumMaterial,
  metalExoskeletonMaterial,
  brushedAlloyMaterial,
  cyanGlowMaterial,
  whiteGlowMaterial,
  clearGlassMaterial,
} from '../materials';
import {
  InstancedBoxes,
  InstancedCylinders,
  type BoxInstanceItem,
  type CylinderInstanceItem,
} from '../utils/InstancedPrimitives';

const monumentStripMaterial = new THREE.MeshBasicMaterial({ color: '#ffffff' });

// District entrance monuments: position [x, y, z], rotation, color, grounded on exact terrain/podium height
const DISTRICT_MONUMENTS: Array<{ pos: [number, number, number]; rotY: number; color: string; label: string }> = [
  { pos: [4.2, 0.0, -24.5], rotY: 0, color: '#00E5FF', label: 'DIST-A • CENTRAL INNOVATION' },
  { pos: [14.0, 0.9, -36.5], rotY: -0.5, color: '#38BDF8', label: 'DIST-B • ACADEMIC DISTRICT' },
  { pos: [-16.0, 0.9, -6.5], rotY: 0.7, color: '#00E5FF', label: 'DIST-C • ADVANCED RESEARCH' },
  { pos: [38.0, 0.9, 10.0], rotY: 0.4, color: '#F59E0B', label: 'DIST-D • STUDENT LIFE' },
  { pos: [-43.0, 0.9, 10.0], rotY: -0.4, color: '#38BDF8', label: 'DIST-E • KNOWLEDGE HUB' },
  { pos: [-4.0, 0.0, 48.0], rotY: 0, color: '#10B981', label: 'DIST-F • RECREATION & LAKE' },
  // Milestone 8 Expanded Master Plan Entrance Markers (grounded at y=0.0 clear of plazas & roads)
  { pos: [-18.0, 0.0, -104.0], rotY: 0, color: '#00E5FF', label: 'EXPO • CONVENTION & EXPO CENTRE' },
  { pos: [-102.0, 0.0, -64.0], rotY: 0.2, color: '#246BFD', label: 'SEC-AI • AI & COMPUTING CENTRE' },
  { pos: [-106.0, 0.0, 32.0], rotY: -0.2, color: '#0D9488', label: 'VENTURE • STARTUP QUARTER' },
  { pos: [102.0, 0.0, 26.0], rotY: 0.1, color: '#F59E0B', label: 'VILLAGE • STUDENT RESIDENTIAL' },
  { pos: [20.0, 0.0, 104.0], rotY: 0, color: '#B91C1C', label: 'ATHLETICS • SPORTS & ATHLETICS PARK' },
];

// Bicycle parking station locations (explicit y=0.0 ground or y=0.9 podium, zero overlap with buildings/stadium)
const BICYCLE_STATIONS: Array<{ pos: [number, number, number]; count: number; rotY: number }> = [
  { pos: [-38.5, 0.0, 5.5], count: 6, rotY: 0 },        // Central Library West Arrival
  { pos: [41.5, 0.9, 14.0], count: 6, rotY: Math.PI / 2 }, // Dining Commons Approach
  { pos: [52.0, 0.9, 44.0], count: 6, rotY: 0 },        // Student Res B South
  { pos: [22.0, 0.9, -37.5], count: 6, rotY: -0.4 },    // Academic Quad Forecourt
  // Milestone 8 Expanded Bicycle Stations (grounded at y=0.0 outside forecourts)
  { pos: [8.0, 0.0, -104.0], count: 8, rotY: 0 },       // Convention Centre Plaza East
  { pos: [101.0, 0.0, 36.0], count: 8, rotY: Math.PI / 2 }, // Residential Village West Entry
  { pos: [16.0, 0.0, 114.0], count: 8, rotY: 0 },       // Athletics Stadium West Promenade
  { pos: [-104.0, 0.0, 24.0], count: 6, rotY: -0.2 },   // Startup Hub East Entry
];

// Autonomous electric shuttle vehicles configuration (aligned with R=96m Mid Ring & R=186m Outer Parkway)
const SHUTTLE_COUNT = 4;
const SHUTTLE_RADIUS_INNER = 96.0;
const SHUTTLE_RADIUS_OUTER = 186.0;
const SHUTTLE_SPEED_INNER = 0.06;
const SHUTTLE_SPEED_OUTER = 0.032;

/**
 * CampusAmenitiesInstanced — Grounded Campus Transit & Micromobility Infrastructure (M9 Repaired)
 */
export function CampusAmenitiesInstanced() {
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const shuttlesRef = useRef<THREE.Group>(null);

  // Shuttle movement strictly on asphalt level (y = 0.05) along unobstructed ring roads
  useFrame(({ clock }) => {
    if (!shuttlesRef.current || !settings.enableSecondaryAnimations) return;
    const time = clock.getElapsedTime();

    shuttlesRef.current.children.forEach((child, i) => {
      const isOuter = i % 2 === 1;
      const radius = isOuter ? SHUTTLE_RADIUS_OUTER : SHUTTLE_RADIUS_INNER;
      const speed = isOuter ? SHUTTLE_SPEED_OUTER : SHUTTLE_SPEED_INNER;
      const angle = time * speed + (i * Math.PI * 2) / SHUTTLE_COUNT;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const tangentAngle = angle + Math.PI / 2;

      child.position.set(x, 0.05, z);
      child.rotation.set(0, -tangentAngle + Math.PI / 2, 0);
    });
  });

  const batchedAmenities = useMemo(() => {
    const darkBoxes: BoxInstanceItem[] = [];
    const titaniumBoxes: BoxInstanceItem[] = [];
    const glowStrips: BoxInstanceItem[] = [];
    const whiteBeacons: BoxInstanceItem[] = [];
    const cyanStrips: BoxInstanceItem[] = [];
    const alloyRacks: BoxInstanceItem[] = [];
    const exoFrames: BoxInstanceItem[] = [];
    const bikeWheels: CylinderInstanceItem[] = [];

    DISTRICT_MONUMENTS.forEach((mon) => {
      const [mx, my, mz] = mon.pos;
      const rot: [number, number, number] = [0, mon.rotY, 0];
      const cosR = Math.cos(mon.rotY);
      const sinR = Math.sin(mon.rotY);
      darkBoxes.push({ pos: [mx, my + 0.25, mz], size: [1.4, 0.5, 0.8], rot });
      titaniumBoxes.push({ pos: [mx, my + 1.6, mz], size: [0.9, 2.2, 0.35], rot });
      glowStrips.push({
        pos: [mx + sinR * 0.19, my + 1.6, mz + cosR * 0.19],
        size: [0.8, 1.9, 0.02],
        rot,
        color: mon.color,
      });
      whiteBeacons.push({ pos: [mx, my + 2.8, mz], size: [0.92, 0.08, 0.38], rot });
    });

    BICYCLE_STATIONS.forEach((station) => {
      const [sx, sy, sz] = station.pos;
      const rot: [number, number, number] = [0, station.rotY, 0];
      const cosR = Math.cos(station.rotY);
      const sinR = Math.sin(station.rotY);
      darkBoxes.push({ pos: [sx, sy + 0.05, sz], size: [station.count * 0.9 + 0.8, 0.1, 2.2], rot });
      cyanStrips.push({ pos: [sx, sy + 0.11, sz], size: [station.count * 0.9 + 0.6, 0.01, 0.06], rot });

      for (let bIdx = 0; bIdx < station.count; bIdx++) {
        const rx = (bIdx - (station.count - 1) / 2) * 0.9;
        const wx = sx + cosR * rx;
        const wz = sz - sinR * rx;
        alloyRacks.push({ pos: [wx, sy + 0.55, wz], size: [0.06, 0.8, 0.9], rot });
        exoFrames.push({
          pos: [wx + cosR * 0.12, sy + 0.45, wz - sinR * 0.12],
          size: [0.04, 0.45, 1.4],
          rot,
        });
        bikeWheels.push({
          pos: [wx + cosR * 0.12 - sinR * 0.55, sy + 0.32, wz - sinR * 0.12 - cosR * 0.55],
          radius: 0.22,
          height: 0.04,
          rot,
        });
        bikeWheels.push({
          pos: [wx + cosR * 0.12 + sinR * 0.55, sy + 0.32, wz - sinR * 0.12 + cosR * 0.55],
          radius: 0.22,
          height: 0.04,
          rot,
        });
      }
    });

    return { darkBoxes, titaniumBoxes, glowStrips, whiteBeacons, cyanStrips, alloyRacks, exoFrames, bikeWheels };
  }, []);

  return (
    <group name="campus-amenities-infrastructure">
      {/* ══════════════════════════════════════════════════════════════
          1. AUTONOMOUS ELECTRIC CAMPUS SHUTTLES (4 Pods on Asphalt y=0.05)
      ══════════════════════════════════════════════════════════════ */}
      <group ref={shuttlesRef} name="autonomous-campus-shuttles">
        {Array.from({ length: SHUTTLE_COUNT }).map((_, idx) => (
          <group key={`shuttle-pod-${idx}`}>
            <mesh position={[0, 0.45, 0]} material={pearlWhiteMaterialFallback} castShadow={shouldCastShadow}>
              <boxGeometry args={[1.8, 0.9, 3.6]} />
            </mesh>
            <mesh position={[0, 0.65, 0]} material={clearGlassMaterial}>
              <boxGeometry args={[1.75, 0.6, 3.2]} />
            </mesh>
            <mesh position={[0, 0.125, 0]} material={darkTitaniumMaterial}>
              <boxGeometry args={[1.85, 0.25, 3.7]} />
            </mesh>
            <mesh position={[0, 0.5, 1.82]} material={cyanGlowMaterial}>
              <boxGeometry args={[1.4, 0.08, 0.05]} />
            </mesh>
            <mesh position={[0, 0.5, -1.82]} material={cyanGlowMaterial}>
              <boxGeometry args={[1.4, 0.08, 0.05]} />
            </mesh>
            <mesh position={[0, 1.05, 0.8]} material={darkTitaniumMaterial}>
              <cylinderGeometry args={[0.15, 0.15, 0.18, 12]} />
            </mesh>
            <mesh position={[0, 1.15, 0.8]} material={cyanGlowMaterial}>
              <cylinderGeometry args={[0.16, 0.16, 0.04, 12]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          2 & 3. INSTANCED MONUMENTS & BICYCLE STATIONS (276 -> 8 Draw Calls)
      ══════════════════════════════════════════════════════════════ */}
      <InstancedBoxes items={batchedAmenities.darkBoxes} material={darkTitaniumMaterial} receiveShadow={settings.shadows} />
      <InstancedBoxes items={batchedAmenities.titaniumBoxes} material={titaniumStructuralMaterial} castShadow={shouldCastShadow} />
      <InstancedBoxes items={batchedAmenities.glowStrips} material={monumentStripMaterial} />
      <InstancedBoxes items={batchedAmenities.whiteBeacons} material={whiteGlowMaterial} />
      <InstancedBoxes items={batchedAmenities.cyanStrips} material={cyanGlowMaterial} />
      <InstancedBoxes items={batchedAmenities.alloyRacks} material={brushedAlloyMaterial} />
      <InstancedBoxes items={batchedAmenities.exoFrames} material={metalExoskeletonMaterial} />
      <InstancedCylinders items={batchedAmenities.bikeWheels} material={darkTitaniumMaterial} segments={8} />
    </group>
  );
}

const pearlWhiteMaterialFallback = new THREE.MeshStandardMaterial({
  color: new THREE.Color('#F8FAFC'),
  roughness: 0.28,
  metalness: 0.25,
});

export default CampusAmenitiesInstanced;
