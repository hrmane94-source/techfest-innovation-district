import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  UNIT_BOX_GEO,
  UNIT_SPHERE_GEO,
  UNIT_CYLINDER_GEO_8,
  UNIT_CYLINDER_GEO_12,
} from './unitGeometries';

const SCRATCH_OBJ = new THREE.Object3D();
const SCRATCH_COLOR = new THREE.Color();

export interface BoxInstanceItem {
  pos: readonly [number, number, number];
  size: readonly [number, number, number];
  rot?: readonly [number, number, number];
  color?: string;
}

export interface CylinderInstanceItem {
  pos: readonly [number, number, number];
  radius?: number;
  height: number;
  rot?: readonly [number, number, number];
  color?: string;
}

export interface SphereInstanceItem {
  pos: readonly [number, number, number];
  radius: number;
  scale?: readonly [number, number, number];
  color?: string;
}

export function InstancedBoxes({
  items,
  material,
  castShadow = false,
  receiveShadow = false,
}: {
  items: readonly BoxInstanceItem[];
  material: THREE.Material;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    let hasColors = false;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      SCRATCH_OBJ.position.set(it.pos[0], it.pos[1], it.pos[2]);
      if (it.rot) {
        SCRATCH_OBJ.rotation.set(it.rot[0], it.rot[1], it.rot[2]);
      } else {
        SCRATCH_OBJ.rotation.set(0, 0, 0);
      }
      SCRATCH_OBJ.scale.set(it.size[0], it.size[1], it.size[2]);
      SCRATCH_OBJ.updateMatrix();
      mesh.setMatrixAt(i, SCRATCH_OBJ.matrix);
      if (it.color) {
        hasColors = true;
        SCRATCH_COLOR.set(it.color);
        mesh.setColorAt(i, SCRATCH_COLOR);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (hasColors && mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [items]);

  if (items.length === 0) return null;

  return (
    <instancedMesh
      ref={ref}
      args={[UNIT_BOX_GEO, material, items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      frustumCulled={false}
    />
  );
}

export function InstancedCylinders({
  items,
  material,
  segments = 8,
  castShadow = false,
  receiveShadow = false,
}: {
  items: readonly CylinderInstanceItem[];
  material: THREE.Material;
  segments?: 8 | 12;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = segments === 12 ? UNIT_CYLINDER_GEO_12 : UNIT_CYLINDER_GEO_8;

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const r = it.radius ?? 1;
      SCRATCH_OBJ.position.set(it.pos[0], it.pos[1], it.pos[2]);
      if (it.rot) {
        SCRATCH_OBJ.rotation.set(it.rot[0], it.rot[1], it.rot[2]);
      } else {
        SCRATCH_OBJ.rotation.set(0, 0, 0);
      }
      SCRATCH_OBJ.scale.set(r, it.height, r);
      SCRATCH_OBJ.updateMatrix();
      mesh.setMatrixAt(i, SCRATCH_OBJ.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [items]);

  if (items.length === 0) return null;

  return (
    <instancedMesh
      ref={ref}
      args={[geo, material, items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      frustumCulled={false}
    />
  );
}

export function InstancedSpheres({
  items,
  material,
  geometry = UNIT_SPHERE_GEO,
  castShadow = false,
  receiveShadow = false,
}: {
  items: readonly SphereInstanceItem[];
  material: THREE.Material;
  geometry?: THREE.BufferGeometry;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      SCRATCH_OBJ.position.set(it.pos[0], it.pos[1], it.pos[2]);
      SCRATCH_OBJ.rotation.set(0, 0, 0);
      if (it.scale) {
        SCRATCH_OBJ.scale.set(it.scale[0] * it.radius, it.scale[1] * it.radius, it.scale[2] * it.radius);
      } else {
        SCRATCH_OBJ.scale.set(it.radius, it.radius, it.radius);
      }
      SCRATCH_OBJ.updateMatrix();
      mesh.setMatrixAt(i, SCRATCH_OBJ.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [items]);

  if (items.length === 0) return null;

  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      frustumCulled={false}
    />
  );
}
