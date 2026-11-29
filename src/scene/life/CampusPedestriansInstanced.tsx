import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGraphicsQuality } from '../../context';

// University student apparel color palette
const STUDENT_PALETTE = [
  new THREE.Color('#2563eb'),
  new THREE.Color('#38bdf8'),
  new THREE.Color('#1e293b'),
  new THREE.Color('#64748b'),
  new THREE.Color('#f8fafc'),
  new THREE.Color('#d97706'),
  new THREE.Color('#059669'),
  new THREE.Color('#b91c1c'),
  new THREE.Color('#475569'),
  new THREE.Color('#7c3aed'),
];

interface PedestrianDef {
  x: number;
  y: number;
  z: number;
  rotY: number;
  type: 'walking' | 'standing' | 'seated';
  speed?: number;
  pathLength?: number;
  pathAxis?: 'x' | 'z' | 'diag';
  colorIdx: number;
}

function generateCampusPedestrians(): PedestrianDef[] {
  const list: PedestrianDef[] = [];
  let colorCounter = 0;
  const nextColor = () => {
    colorCounter = (colorCounter + 1) % STUDENT_PALETTE.length;
    return colorCounter;
  };

  // ─────────────────────────────────────────────────────────────────────────
  // 1. WALKING STUDENTS ALONG PLAZA, PODIUMS & BOULEVARDS
  // Every Y coordinate matches the exact ground/podium height beneath!
  // ─────────────────────────────────────────────────────────────────────────
  // Central Plaza Inner Terrace Walkers (radius 17..22m, height = 0.80m on outer podium)
  [-20, -18, 18, 20].forEach((coord, idx) => {
    list.push({
      x: coord,
      y: 0.80,
      z: idx % 2 === 0 ? -5 : 5,
      rotY: idx % 2 === 0 ? 0 : Math.PI,
      type: 'walking',
      speed: 1.7,
      pathLength: 6,
      pathAxis: 'z',
      colorIdx: nextColor(),
    });
    list.push({
      x: idx % 2 === 0 ? -5 : 5,
      y: 0.80,
      z: coord,
      rotY: idx % 2 === 0 ? Math.PI / 2 : -Math.PI / 2,
      type: 'walking',
      speed: 1.6,
      pathLength: 6,
      pathAxis: 'x',
      colorIdx: nextColor(),
    });
  });

  // Ground-Level East & West Avenue Sidewalk Walkers (y = 0.00, outside road X > 46 or X < -46)
  for (let i = 0; i < 6; i++) {
    const xE = 48 + i * 16;
    list.push({
      x: xE,
      y: 0.0,
      z: 4.5,
      rotY: i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2,
      type: 'walking',
      speed: 1.8,
      pathLength: 8,
      pathAxis: 'x',
      colorIdx: nextColor(),
    });
    const xW = -48 - i * 16;
    list.push({
      x: xW,
      y: 0.0,
      z: -4.5,
      rotY: i % 2 === 0 ? -Math.PI / 2 : Math.PI / 2,
      type: 'walking',
      speed: 1.8,
      pathLength: 8,
      pathAxis: 'x',
      colorIdx: nextColor(),
    });
  }

  // Academic District Platform Walkers ([28, 0.9, -54])
  for (let step = 0; step < 5; step++) {
    list.push({
      x: 18 + step * 4.5,
      y: 0.9,
      z: -39 - (step % 2) * 2.5,
      rotY: -0.6,
      type: 'walking',
      speed: 1.6,
      pathLength: 6,
      pathAxis: 'x',
      colorIdx: nextColor(),
    });
  }

  // Student Life Platform Walkers ([58, 0.9, 28])
  for (let step = 0; step < 5; step++) {
    list.push({
      x: 44 + step * 4.2,
      y: 0.9,
      z: 27 + (step % 2) * 3.0,
      rotY: Math.PI / 2,
      type: 'walking',
      speed: 1.7,
      pathLength: 6,
      pathAxis: 'x',
      colorIdx: nextColor(),
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // 2. CONVERSATION GROUPS & STANDING STUDENTS
  // ─────────────────────────────────────────────────────────────────────────
  // Central Plaza Inner Terrace Hubs (r ~ 13..15? Inner terrace top=1.25 around [±10,±10])
  const plazaHubs: Array<[number, number, number]> = [
    [-7.5, 1.25, -7.5],
    [7.5, 1.25, -7.5],
    [-6.5, 1.25, 7.5],
    [0, 0.80, -20.5],
    [0, 0.80, 20.5],
    [-20.5, 0.80, 0],
    [20.5, 0.80, 0],
  ];

  plazaHubs.forEach(([hx, hy, hz], hIdx) => {
    const groupSize = 2 + (hIdx % 3);
    for (let g = 0; g < groupSize; g++) {
      const ang = (g * Math.PI * 2) / groupSize;
      list.push({
        x: hx + Math.cos(ang) * 0.85,
        y: hy,
        z: hz + Math.sin(ang) * 0.85,
        rotY: ang + Math.PI,
        type: 'standing',
        colorIdx: nextColor(),
      });
    }
  });

  // Academic Quadrangle Clusters (clear of buildings, on podium y=0.90)
  [
    [28, 1.0, -44],
    [31, 1.0, -46],
  ].forEach(([qx, qy, qz]) => {
    for (let g = 0; g < 3; g++) {
      const ang = (g * Math.PI * 2) / 3;
      list.push({
        x: qx + Math.cos(ang) * 0.8,
        y: qy,
        z: qz + Math.sin(ang) * 0.8,
        rotY: ang + Math.PI,
        type: 'standing',
        colorIdx: nextColor(),
      });
    }
  });

  // Student Life Dining Patio Clusters (centered around [58, 0.9, 28])
  [
    [55, 1.0, 20],
    [58, 1.0, 29],
  ].forEach(([sx, sy, sz]) => {
    for (let g = 0; g < 3; g++) {
      const ang = (g * Math.PI * 2) / 3;
      list.push({
        x: sx + Math.cos(ang) * 0.75,
        y: sy,
        z: sz + Math.sin(ang) * 0.75,
        rotY: ang + Math.PI,
        type: 'standing',
        colorIdx: nextColor(),
      });
    }
  });

  // ─────────────────────────────────────────────────────────────────────────
  // 3. SEATED STUDENTS (STUDYING & RELAXING)
  // ─────────────────────────────────────────────────────────────────────────
  // Reflecting Pool Perimeter Benches (Plaza terrace level, r = 16.4, bench top 1.45)
  for (let b = 0; b < 8; b++) {
    const ang = (b * Math.PI * 2) / 8 + Math.PI / 8;
    const rad = 16.4;
    list.push({
      x: Math.cos(ang) * rad,
      y: 1.25,
      z: Math.sin(ang) * rad,
      rotY: ang + Math.PI,
      type: 'seated',
      colorIdx: nextColor(),
    });
  }

  // Student Amphitheater Tiers (Plaza SE)
  for (let tier = 0; tier < 3; tier++) {
    const radius = 5.2 + tier * 1.4;
    const count = 4 + tier * 2;
    for (let a = 0; a < count; a++) {
      const angle = (a / (count - 1)) * (Math.PI * 0.7) - Math.PI * 0.35;
      const lx = Math.cos(angle) * radius;
      const lz = Math.sin(angle) * radius;
      const rx = lx * Math.cos(-Math.PI / 4) - lz * Math.sin(-Math.PI / 4);
      const rz = lx * Math.sin(-Math.PI / 4) + lz * Math.cos(-Math.PI / 4);

      list.push({
        x: 11.5 + rx,
        y: 1.15 + tier * 0.25,
        z: 11.5 + rz,
        rotY: angle + Math.PI / 4,
        type: 'seated',
        colorIdx: nextColor(),
      });
    }
  }

  // Central Library Front Benches & Knowledge Learning Pavilion Pods (y = 0.90 / 1.02)
  [
    [-25, 0.9, 4.9],
    [-31, 0.9, 4.9],
    [-51, 1.04, 29],
    [-49, 1.04, 27],
  ].forEach(([lx, ly, lz], idx) => {
    list.push({
      x: lx,
      y: ly,
      z: lz,
      rotY: idx % 2 === 0 ? 0.3 : -0.3,
      type: 'seated',
      colorIdx: nextColor(),
    });
  });

  // Lakeside Botanical Promenade Benches (South Bank z=76, y=0.12) & Pier ([4, 0.44, 68])
  [
    [-16, 0.12, 76],
    [-8, 0.12, 76],
    [0, 0.12, 76],
    [8, 0.12, 76],
    [4, 0.44, 68],
  ].forEach(([kx, ky, kz]) => {
    list.push({
      x: kx,
      y: ky,
      z: kz,
      rotY: 0,
      type: 'seated',
      colorIdx: nextColor(),
    });
  });

  // ─────────────────────────────────────────────────────────────────────────
  // 4. RESEARCHERS & NASA EXHIBIT VISITORS
  // ─────────────────────────────────────────────────────────────────────────
  // NASA Mars 2020 Perseverance Rover Viewing Arena ([18, 0.9, -10])
  [
    [13.5, 0.9, -6.5],
    [22.5, 0.9, -6.5],
    [17.5, 0.9, -5.2],
    [21.0, 0.9, -14.5],
  ].forEach(([rx, ry, rz], rIdx) => {
    list.push({
      x: rx,
      y: ry,
      z: rz,
      rotY: -0.4 + rIdx * 0.3,
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // NASA James Webb Space Telescope Pavilion ([ -22, 0.9, 27])
  [
    [-18.5, 0.9, 32],
    [-25.5, 0.9, 32],
    [-22.0, 0.9, 32.5],
    [-22.0, 0.9, 21.5],
  ].forEach(([jx, jy, jz], jIdx) => {
    list.push({
      x: jx,
      y: jy,
      z: jz,
      rotY: 0.5 + jIdx * 0.3,
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // NASA 70M Deep Space Network Telemetry Station ([-34, 0.9, 30])
  [
    [-30, 0.9, 34.5],
    [-38, 0.9, 34.5],
    [-34, 0.9, 35.5],
  ].forEach(([dx, dy, dz], dIdx) => {
    list.push({
      x: dx,
      y: dy,
      z: dz,
      rotY: -0.6 + dIdx * 0.4,
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // AI & Computational Sciences Lab Entrance
  [
    [-21, 0.9, -17],
    [-20, 0.9, -15],
    [-25, 0.9, -16],
  ].forEach(([ax, ay, az]) => {
    list.push({
      x: ax,
      y: ay,
      z: az,
      rotY: 0.8,
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // Cybersecurity Defense Matrix Entrance ([21, 0.9, 22])
  [
    [20, 0.9, 15],
    [25, 0.9, 26],
    [19, 0.9, 27],
  ].forEach(([cx, cy, cz]) => {
    list.push({
      x: cx,
      y: cy,
      z: cz,
      rotY: -0.7,
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // Innovation Exhibition Pavilion Demo Visitors ([0, 0.9, -32])
  [
    [-4, 0.9, -24.5],
    [-1, 0.9, -24.5],
    [2, 0.9, -24.5],
    [5, 0.9, -24.5],
  ].forEach(([ex, ey, ez], eIdx) => {
    list.push({
      x: ex,
      y: ey,
      z: ez,
      rotY: eIdx % 2 === 0 ? 0.2 : -0.2,
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // ─────────────────────────────────────────────────────────────────────────
  // 5. MILESTONE 8 EXPANDED FACILITIES PEDESTRIAN LIFE (Exact Grounding!)
  // ─────────────────────────────────────────────────────────────────────────
  // A. Techfest Convention & Expo Centre Forecourt & Plaza ([-10, 0, -152], plaza at z=-116, y=0.06)
  [
    [-10, 0.06, -112],
    [-16, 0.06, -118],
    [-4, 0.06, -118],
    [8, 0.06, -114],
    [-12, 0.06, -124],
    [-2, 0.06, -124],
    [12, 0.06, -120],
    [-20, 0.06, -114],
  ].forEach(([ex, ey, ez], idx) => {
    list.push({
      x: ex,
      y: ey,
      z: ez,
      rotY: (idx * 0.8) % (Math.PI * 2),
      type: idx % 3 === 0 ? 'walking' : 'standing',
      speed: 1.4,
      pathLength: 6,
      pathAxis: 'x',
      colorIdx: nextColor(),
    });
  });

  // B. Startup & Entrepreneurship Quarter Courtyard ([-136, 0.9, 34])
  [
    [-136, 0.95, 39],
    [-131, 0.95, 34],
    [-141, 0.95, 34],
    [-133, 0.95, 43],
    [-139, 0.95, 30],
    [-128, 0.95, 38],
  ].forEach(([vx, vy, vz], idx) => {
    list.push({
      x: vx,
      y: vy,
      z: vz,
      rotY: (idx * 1.1) % (Math.PI * 2),
      type: idx % 2 === 0 ? 'seated' : 'standing',
      colorIdx: nextColor(),
    });
  });

  // C. Advanced AI & Computing Research Courtyard ([-126, 0.9, -72])
  [
    [-120, 0.95, -62],
    [-125, 0.95, -60],
    [-116, 0.95, -64],
    [-123, 0.95, -56],
    [-128, 0.95, -64],
  ].forEach(([ax, ay, az], idx) => {
    list.push({
      x: ax,
      y: ay,
      z: az,
      rotY: (idx * 0.9) % (Math.PI * 2),
      type: 'standing',
      colorIdx: nextColor(),
    });
  });

  // D. Student Residential Village Quadrangle ([134, 0.9, 30] -> Quad centered [134, 1.0, 31])
  [
    [131, 1.02, 30],
    [135, 1.02, 33],
    [133, 1.02, 27],
    [136, 1.02, 28],
    [132, 1.02, 34],
    [137, 1.02, 31],
  ].forEach(([rx, ry, rz], idx) => {
    list.push({
      x: rx,
      y: ry,
      z: rz,
      rotY: (idx * 0.7) % (Math.PI * 2),
      type: idx % 2 === 0 ? 'seated' : 'walking',
      speed: 1.5,
      pathLength: 5,
      pathAxis: 'z',
      colorIdx: nextColor(),
    });
  });

  // E. Sports Complex Spectator Grandstands & Stadium Track ([48, 0, 124])
  [
    [42, 0.95, 143.5],
    [48, 0.95, 143.5],
    [54, 0.95, 143.5],
    [32, 0.46, 124],
    [64, 0.46, 124],
    [48, 0.46, 108],
    [48, 0.46, 139],
  ].forEach(([sx, sy, sz], idx) => {
    list.push({
      x: sx,
      y: sy,
      z: sz,
      rotY: 0,
      type: idx < 3 ? 'seated' : 'standing',
      colorIdx: nextColor(),
    });
  });

  // F. Botanical Gardens Boardwalk Strollers ([-28, 0, 120], boardwalk X=-28, Z[104..136], y=0.45)
  [
    [-28.6, 0.45, 108],
    [-27.4, 0.45, 114],
    [-28.2, 0.45, 120],
    [-27.8, 0.45, 126],
    [-28.4, 0.45, 132],
    [-8.0, 0.0, 110],
  ].forEach(([bx, by, bz], idx) => {
    list.push({
      x: bx,
      y: by,
      z: bz,
      rotY: idx % 2 === 0 ? 0.1 : -0.1,
      type: idx % 2 === 0 ? 'walking' : 'standing',
      speed: 1.2,
      pathLength: 4,
      pathAxis: 'z',
      colorIdx: nextColor(),
    });
  });

  return list;
}

const CAMPUS_PEDESTRIANS = generateCampusPedestrians();

/**
 * CampusPedestriansInstanced — Ultra-High-Performance Living University Population
 * Grounded accurately across all podiums, boardwalks, and ground plazas (2 draw calls total).
 */
export function CampusPedestriansInstanced() {
  const { settings } = useGraphicsQuality();
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const headRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const bodyGeo = useMemo(() => new THREE.BoxGeometry(0.32, 1.15, 0.22), []);
  const headGeo = useMemo(() => new THREE.SphereGeometry(0.14, 8, 8), []);

  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        roughness: 0.72,
        metalness: 0.12,
      }),
    []
  );

  const headMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#CBD5E1'),
        roughness: 0.45,
        metalness: 0.45,
      }),
    []
  );

  useEffect(() => {
    if (!bodyRef.current || !headRef.current) return;

    CAMPUS_PEDESTRIANS.forEach((person, i) => {
      const bodyY = person.type === 'seated' ? person.y + 0.42 : person.y + 0.575;
      const bodyScaleY = person.type === 'seated' ? 0.75 : 1.0;

      dummy.position.set(person.x, bodyY, person.z);
      dummy.rotation.set(0, person.rotY, 0);
      dummy.scale.set(1.0, bodyScaleY, 1.0);
      dummy.updateMatrix();
      bodyRef.current!.setMatrixAt(i, dummy.matrix);

      const color = STUDENT_PALETTE[person.colorIdx];
      bodyRef.current!.setColorAt(i, color);

      const headY = person.type === 'seated' ? person.y + 0.90 : person.y + 1.24;
      dummy.position.set(person.x, headY, person.z);
      dummy.rotation.set(0, person.rotY, 0);
      dummy.scale.set(1.0, 1.0, 1.0);
      dummy.updateMatrix();
      headRef.current!.setMatrixAt(i, dummy.matrix);
    });

    bodyRef.current.instanceMatrix.needsUpdate = true;
    if (bodyRef.current.instanceColor) bodyRef.current.instanceColor.needsUpdate = true;
    headRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy]);

  useFrame(({ clock }) => {
    if (!bodyRef.current || !headRef.current || !settings.enableSecondaryAnimations) return;
    const time = clock.getElapsedTime();

    let needsUpdate = false;

    for (let i = 0; i < CAMPUS_PEDESTRIANS.length; i++) {
      const person = CAMPUS_PEDESTRIANS[i];
      if (person.type !== 'walking' || !person.speed || !person.pathLength) continue;

      needsUpdate = true;
      const cycle = Math.sin(time * person.speed + i * 0.7);
      const deltaPos = cycle * (person.pathLength * 0.4);

      let curX = person.x;
      let curZ = person.z;

      if (person.pathAxis === 'x') {
        curX = person.x + deltaPos;
      } else if (person.pathAxis === 'z') {
        curZ = person.z + deltaPos;
      } else {
        curX = person.x + deltaPos * 0.7;
        curZ = person.z + deltaPos * 0.7;
      }

      const gaitBob = Math.abs(Math.sin(time * person.speed * 2 + i * 0.7)) * 0.04;

      dummy.position.set(curX, person.y + 0.575 + gaitBob, curZ);
      dummy.rotation.set(0, person.rotY, 0);
      dummy.scale.set(1.0, 1.0, 1.0);
      dummy.updateMatrix();
      bodyRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(curX, person.y + 1.24 + gaitBob, curZ);
      dummy.rotation.set(0, person.rotY, 0);
      dummy.scale.set(1.0, 1.0, 1.0);
      dummy.updateMatrix();
      headRef.current.setMatrixAt(i, dummy.matrix);
    }

    if (needsUpdate) {
      bodyRef.current.instanceMatrix.needsUpdate = true;
      headRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group name="campus-pedestrians-population">
      <instancedMesh
        ref={bodyRef}
        args={[bodyGeo, bodyMaterial, CAMPUS_PEDESTRIANS.length]}
        castShadow={settings.shadowCasting === 'all'}
      />
      <instancedMesh
        ref={headRef}
        args={[headGeo, headMaterial, CAMPUS_PEDESTRIANS.length]}
      />
    </group>
  );
}

export default CampusPedestriansInstanced;
