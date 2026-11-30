import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGraphicsQuality } from '../../context';
import {
  roadMaterial,
  roadMarkingWhiteMaterial,
  roadMarkingYellowMaterial,
  crosswalkMarkingMaterial,
  brushedAlloyMaterial,
  cyanGlowMaterial,
  whiteGlowMaterial,
} from '../materials';
import { InstancedBoxes, type BoxInstanceItem } from '../utils/InstancedPrimitives';
import { StaticMergeGroup } from '../utils/StaticMergeGroup';

// Deterministic traffic pulse configuration across clean, unobstructed road network
function createTrafficPulses() {
  const count = 48;
  const items = [];

  for (let i = 0; i < count; i++) {
    // 0: E-W West, 1: E-W East, 2: S Entrance, 3: Mid Ring R=96m, 4: Outer Parkway R=186m
    const routeType = i % 5;
    const speed = 5.5 + (i % 5) * 1.4;
    const progress = (i * 0.137) % 1;
    const color = i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'blue' : 'orange';

    items.push({ routeType, speed, progress, color, index: i });
  }
  return items;
}

const STATIC_TRAFFIC_PULSES = createTrafficPulses();

// Streetlights positioned strictly alongside unobstructed roadways (zero overlap with buildings/plazas)
function createStreetlightPositions() {
  const positions: Array<{ pos: [number, number, number]; rotY: number }> = [];

  // North Approach Boulevard (between Pavilions Z=-46 and Mid Ring Z=-90)
  [-50, -64, -78].forEach((z) => {
    positions.push({ pos: [-4.1, 0, z], rotY: Math.PI / 2 });
    positions.push({ pos: [4.1, 0, z], rotY: -Math.PI / 2 });
  });

  // North Gate Entrance (outside Outer Parkway Z=-196..-220)
  [-198, -214].forEach((z) => {
    positions.push({ pos: [-4.1, 0, z], rotY: Math.PI / 2 });
    positions.push({ pos: [4.1, 0, z], rotY: -Math.PI / 2 });
  });

  // South Campus Entrance Boulevard (Z=105..218, clear between Botanical Pond & Stadium)
  [106, 122, 138, 154, 170, 198, 214].forEach((z) => {
    positions.push({ pos: [-4.1, 0, z], rotY: Math.PI / 2 });
    positions.push({ pos: [4.1, 0, z], rotY: -Math.PI / 2 });
  });

  // West Campus Avenue (X=-218..-44, clear of Library at X=-36)
  [-214, -198, -172, -152, -132, -112, -82, -64, -46].forEach((x) => {
    positions.push({ pos: [x, 0, -4.1], rotY: 0 });
    positions.push({ pos: [x, 0, 4.1], rotY: Math.PI });
  });

  // East Campus Avenue (X=46..218)
  [48, 66, 84, 112, 132, 152, 172, 198, 214].forEach((x) => {
    positions.push({ pos: [x, 0, -4.1], rotY: 0 });
    positions.push({ pos: [x, 0, 4.1], rotY: Math.PI });
  });

  // Mid Campus Ring Road Streetlights (outer shoulder R=100.2m, 16 units)
  for (let i = 0; i < 16; i++) {
    const ang = (i * Math.PI * 2) / 16 + Math.PI / 16;
    const rad = 100.2;
    positions.push({
      pos: [Math.cos(ang) * rad, 0, Math.sin(ang) * rad],
      rotY: -ang - Math.PI / 2,
    });
  }

  // Grand Outer Campus Parkway Loop Streetlights (outer shoulder R=190.8m, 24 units)
  for (let i = 0; i < 24; i++) {
    const ang = (i * Math.PI * 2) / 24 + Math.PI / 24;
    const rad = 190.8;
    positions.push({
      pos: [Math.cos(ang) * rad, 0, Math.sin(ang) * rad],
      rotY: -ang - Math.PI / 2,
    });
  }

  return positions;
}

const STREETLIGHT_POSITIONS = createStreetlightPositions();

/**
 * High-performance batched streetlights using InstancedMesh (2 draw calls)
 */
function StreetlightsInstanced({ castShadow }: { castShadow: boolean }) {
  const mastRef = useRef<THREE.InstancedMesh>(null);
  const headRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    if (!mastRef.current || !headRef.current) return;
    const dummy = new THREE.Object3D();

    STREETLIGHT_POSITIONS.forEach((light, i) => {
      dummy.position.set(light.pos[0], light.pos[1] + 1.8, light.pos[2]);
      dummy.rotation.set(0, light.rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mastRef.current!.setMatrixAt(i, dummy.matrix);

      const armOffset = 0.55;
      const headX = light.pos[0] + Math.sin(light.rotY) * armOffset;
      const headZ = light.pos[2] + Math.cos(light.rotY) * armOffset;
      dummy.position.set(headX, light.pos[1] + 3.65, headZ);
      dummy.rotation.set(0, light.rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      headRef.current!.setMatrixAt(i, dummy.matrix);
    });

    mastRef.current.instanceMatrix.needsUpdate = true;
    headRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group name="instanced-streetlights-network">
      <instancedMesh
        ref={mastRef}
        args={[undefined, undefined, STREETLIGHT_POSITIONS.length]}
        material={brushedAlloyMaterial}
        castShadow={castShadow}
      >
        <cylinderGeometry args={[0.06, 0.1, 3.6, 6]} />
      </instancedMesh>
      <instancedMesh
        ref={headRef}
        args={[undefined, undefined, STREETLIGHT_POSITIONS.length]}
        material={whiteGlowMaterial}
      >
        <boxGeometry args={[0.35, 0.08, 0.16]} />
      </instancedMesh>
    </group>
  );
}

/**
 * CityRoads — Segmented Arterial Roads, Clear Ring Parkway Network & Traffic Pulses (M9 Collision-Free)
 */
export function CityRoads() {
  const { settings } = useGraphicsQuality();
  const trafficMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const activeTrafficCount = Math.min(settings.trafficCount, STATIC_TRAFFIC_PULSES.length);

  // Animate moving transit pulses along unobstructed road paths
  useFrame((_, delta) => {
    if (!trafficMeshRef.current || !settings.enableSecondaryAnimations) return;

    for (let i = 0; i < activeTrafficCount; i++) {
      const pulse = STATIC_TRAFFIC_PULSES[i];
      pulse.progress = (pulse.progress + delta * (pulse.speed / 100)) % 1;

      let x: number;
      const y = 0.18;
      let z: number;
      let rotY: number;

      if (pulse.routeType === 0) {
        // West E-W Avenue (X from -220 to -42)
        const dir = pulse.index % 2 === 0 ? 1 : -1;
        const laneOffset = dir > 0 ? 1.5 : -1.5;
        x = dir > 0 ? -220 + pulse.progress * 178 : -42 - pulse.progress * 178;
        z = laneOffset;
        rotY = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else if (pulse.routeType === 1) {
        // East E-W Avenue (X from 42 to 220)
        const dir = pulse.index % 2 === 0 ? 1 : -1;
        const laneOffset = dir > 0 ? 1.5 : -1.5;
        x = dir > 0 ? 42 + pulse.progress * 178 : 220 - pulse.progress * 178;
        z = laneOffset;
        rotY = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else if (pulse.routeType === 2) {
        // South Entrance Avenue (Z from 100 to 220)
        const dir = pulse.index % 2 === 0 ? 1 : -1;
        const laneOffset = dir > 0 ? 1.5 : -1.5;
        z = dir > 0 ? 100 + pulse.progress * 120 : 220 - pulse.progress * 120;
        x = laneOffset;
        rotY = dir > 0 ? 0 : Math.PI;
      } else if (pulse.routeType === 3) {
        // Mid Campus Ring Road (R = 96.0m, 100% clear of all buildings)
        const radius = 96.0;
        const angle = pulse.progress * Math.PI * 2 + pulse.index * 0.25;
        x = Math.cos(angle) * radius;
        z = Math.sin(angle) * radius;
        rotY = -angle;
      } else {
        // Grand Outer Campus Parkway Loop (R = 186.0m, encircles entire 460m master plan)
        const radius = 186.0;
        const angle = pulse.progress * Math.PI * 2 + pulse.index * 0.18;
        x = Math.cos(angle) * radius;
        z = Math.sin(angle) * radius;
        rotY = -angle;
      }

      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.set(0.6, 0.2, 1.8);
      dummy.updateMatrix();

      trafficMeshRef.current!.setMatrixAt(pulse.index, dummy.matrix);
    }

    trafficMeshRef.current.instanceMatrix.needsUpdate = true;
  });

  const crosswalkItems = useMemo<BoxInstanceItem[]>(() => {
    const list: BoxInstanceItem[] = [];
    [-54, -84, 108, 174].forEach((crossZ) => {
      [-2.2, -1.4, -0.6, 0.2, 1.0, 1.8].forEach((barX) => {
        list.push({ pos: [barX, 0.047, crossZ], size: [0.42, 0.008, 2.8] });
      });
    });
    [-112, -52, 52, 112].forEach((crossX) => {
      [-2.2, -1.4, -0.6, 0.2, 1.0, 1.8].forEach((barZ) => {
        list.push({ pos: [crossX, 0.047, barZ], size: [2.8, 0.008, 0.42] });
      });
    });
    return list;
  }, []);

  const shouldCastShadow = settings.shadowCasting === 'all';

  return (
    <group name="city-roads-infrastructure">
      <StaticMergeGroup rebuildKey={`${settings.shadowCasting}-${settings.shadows}`}>
      {/* ── 1. NORTH ARTERIAL ROAD SEGMENTS (Stops cleanly clear of Pavilions, Mid Ring & Convention Centre) ── */}
      {/* Inner North Boulevard: Z [-93..-42] (Length 51m) */}
      <group position={[0, 0.02, -67.5]}>
        <mesh material={roadMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[6.6, 0.04, 51]} />
        </mesh>
        <mesh position={[-0.08, 0.026, 0]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[0.07, 0.008, 50]} />
        </mesh>
        <mesh position={[0.08, 0.026, 0]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[0.07, 0.008, 50]} />
        </mesh>
        <mesh position={[-3.0, 0.026, 0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[0.08, 0.008, 50]} />
        </mesh>
        <mesh position={[3.0, 0.026, 0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[0.08, 0.008, 50]} />
        </mesh>
      </group>

      {/* Outer North Gate Approach: Z [-228..-189] (Length 39m) */}
      <group position={[0, 0.02, -208.5]}>
        <mesh material={roadMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[6.6, 0.04, 39]} />
        </mesh>
        <mesh position={[-0.08, 0.026, 0]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[0.07, 0.008, 38]} />
        </mesh>
        <mesh position={[0.08, 0.026, 0]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[0.07, 0.008, 38]} />
        </mesh>
      </group>

      {/* ── 2. SOUTH ARTERIAL BOULEVARD (Unobstructed corridor Z [99..228], clears Botanical & Stadium) ── */}
      <group position={[0, 0.02, 163.5]}>
        <mesh material={roadMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[6.6, 0.04, 129]} />
        </mesh>
        <mesh position={[-0.08, 0.026, 0]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[0.07, 0.008, 127]} />
        </mesh>
        <mesh position={[0.08, 0.026, 0]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[0.07, 0.008, 127]} />
        </mesh>
        <mesh position={[-3.0, 0.026, 0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[0.08, 0.008, 127]} />
        </mesh>
        <mesh position={[3.0, 0.026, 0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[0.08, 0.008, 127]} />
        </mesh>
      </group>

      {/* ── 3. WEST ARTERIAL AVENUE (X [-228..-38], stops cleanly at University Library Plaza!) ── */}
      <group position={[-133, 0.02, 0]}>
        <mesh material={roadMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[190, 0.04, 6.6]} />
        </mesh>
        <mesh position={[0, 0.026, -0.08]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[188, 0.008, 0.07]} />
        </mesh>
        <mesh position={[0, 0.026, 0.08]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[188, 0.008, 0.07]} />
        </mesh>
        <mesh position={[0, 0.026, -3.0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[188, 0.008, 0.08]} />
        </mesh>
        <mesh position={[0, 0.026, 3.0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[188, 0.008, 0.08]} />
        </mesh>
      </group>

      {/* ── 4. EAST ARTERIAL AVENUE (X [42..228], unobstructed all the way East!) ── */}
      <group position={[135, 0.02, 0]}>
        <mesh material={roadMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[186, 0.04, 6.6]} />
        </mesh>
        <mesh position={[0, 0.026, -0.08]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[184, 0.008, 0.07]} />
        </mesh>
        <mesh position={[0, 0.026, 0.08]} material={roadMarkingYellowMaterial}>
          <boxGeometry args={[184, 0.008, 0.07]} />
        </mesh>
        <mesh position={[0, 0.026, -3.0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[184, 0.008, 0.08]} />
        </mesh>
        <mesh position={[0, 0.026, 3.0]} material={roadMarkingWhiteMaterial}>
          <boxGeometry args={[184, 0.008, 0.08]} />
        </mesh>
      </group>

      {/* ── 5. MID CAMPUS RING ROAD (R = 96.0m, 100% clear between Inner 6 & Outer 7 clusters) ── */}
      <mesh position={[0, 0.044, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMaterial} receiveShadow={settings.shadows}>
        <ringGeometry args={[93.0, 99.0, 96]} />
      </mesh>
      <mesh position={[0, 0.049, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMarkingWhiteMaterial}>
        <ringGeometry args={[95.9, 96.1, 96]} />
      </mesh>
      <mesh position={[0, 0.048, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMarkingWhiteMaterial}>
        <ringGeometry args={[93.1, 93.25, 96]} />
      </mesh>
      <mesh position={[0, 0.048, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMarkingWhiteMaterial}>
        <ringGeometry args={[98.75, 98.9, 96]} />
      </mesh>

      {/* ── 6. GRAND OUTER CAMPUS PARKWAY LOOP (R = 186.0m, encircles entire 460m master plan) ── */}
      <mesh position={[0, 0.044, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMaterial} receiveShadow={settings.shadows}>
        <ringGeometry args={[182.6, 189.4, 128]} />
      </mesh>
      <mesh position={[0, 0.049, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMarkingWhiteMaterial}>
        <ringGeometry args={[185.9, 186.1, 128]} />
      </mesh>
      <mesh position={[0, 0.048, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMarkingWhiteMaterial}>
        <ringGeometry args={[182.7, 182.85, 128]} />
      </mesh>
      <mesh position={[0, 0.048, 0]} rotation={[-Math.PI / 2, 0, 0]} material={roadMarkingWhiteMaterial}>
        <ringGeometry args={[189.15, 189.3, 128]} />
      </mesh>
      </StaticMergeGroup>

      {/* ── 7. INSTANCED PEDESTRIAN ZEBRA CROSSWALKS (48 -> 1 Draw Call) ── */}
      <InstancedBoxes items={crosswalkItems} material={crosswalkMarkingMaterial} />

      {/* ── 8. BATCHED INSTANCED STREETLIGHTS (2 draw calls total) ── */}
      <StreetlightsInstanced castShadow={shouldCastShadow} />

      {/* ── 9. INSTANCED MOVING TRANSIT PULSES ── */}
      <instancedMesh
        ref={trafficMeshRef}
        args={[undefined, undefined, activeTrafficCount]}
        material={cyanGlowMaterial}
      >
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
    </group>
  );
}

export default CityRoads;
