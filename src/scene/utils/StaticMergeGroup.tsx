import { useLayoutEffect, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface StaticMergeGroupProps {
  children: ReactNode;
  /** Optional key hint (e.g. shadow settings) that rebuilds static batches when changed */
  rebuildKey?: string;
}

const INV_ROOT = new THREE.Matrix4();
const REL_MATRIX = new THREE.Matrix4();

/**
 * StaticMergeGroup — Merges static opaque child meshes by (material, shadow flags, geometry layout)
 * before first WebGL render to collapse ~1,700 individual draw calls into ~80 batched GPU draws.
 * Fully idempotent under React StrictMode and dynamic quality tier changes.
 */
export function StaticMergeGroup({ children, rebuildKey }: StaticMergeGroupProps) {
  const rawRef = useRef<THREE.Group>(null);
  const mergedRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const rawGroup = rawRef.current;
    const mergedHolder = mergedRef.current;
    if (!rawGroup || !mergedHolder) return;

    rawGroup.updateWorldMatrix(true, true);
    INV_ROOT.copy(rawGroup.matrixWorld).invert();

    interface MergeBucket {
      material: THREE.Material;
      castShadow: boolean;
      receiveShadow: boolean;
      geos: THREE.BufferGeometry[];
      sources: THREE.Mesh[];
    }

    const buckets = new Map<string, MergeBucket>();
    const savedState = new Map<
      THREE.Mesh,
      { visible: boolean; castShadow: boolean; receiveShadow: boolean }
    >();

    rawGroup.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      if (
        (mesh as THREE.InstancedMesh).isInstancedMesh ||
        (mesh as THREE.SkinnedMesh).isSkinnedMesh ||
        Array.isArray(mesh.material) ||
        !mesh.geometry ||
        !mesh.material ||
        mesh.material.transparent
      ) {
        return;
      }

      const geo = mesh.geometry;
      const attrs = Object.keys(geo.attributes).sort().join(',');
      const indexed = geo.index ? 'idx' : 'non';
      const key = `${mesh.material.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}|${attrs}|${indexed}`;

      REL_MATRIX.multiplyMatrices(INV_ROOT, mesh.matrixWorld);
      const cloned = geo.clone();
      cloned.applyMatrix4(REL_MATRIX);

      let bucket = buckets.get(key);
      if (!bucket) {
        bucket = {
          material: mesh.material,
          castShadow: mesh.castShadow,
          receiveShadow: mesh.receiveShadow,
          geos: [],
          sources: [],
        };
        buckets.set(key, bucket);
      }
      bucket.geos.push(cloned);
      bucket.sources.push(mesh);
    });

    const createdGeos: THREE.BufferGeometry[] = [];

    buckets.forEach(({ material, castShadow, receiveShadow, geos, sources }) => {
      if (geos.length <= 1) {
        geos.forEach((g) => g.dispose());
        return;
      }

      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());

      if (merged) {
        createdGeos.push(merged);
        const batchMesh = new THREE.Mesh(merged, material);
        batchMesh.castShadow = castShadow;
        batchMesh.receiveShadow = receiveShadow;
        mergedHolder.add(batchMesh);

        sources.forEach((src) => {
          savedState.set(src, {
            visible: src.visible,
            castShadow: src.castShadow,
            receiveShadow: src.receiveShadow,
          });
          src.visible = false;
          src.castShadow = false;
          src.receiveShadow = false;
        });
      }
    });

    return () => {
      savedState.forEach((orig, src) => {
        src.visible = orig.visible;
        src.castShadow = orig.castShadow;
        src.receiveShadow = orig.receiveShadow;
      });
      while (mergedHolder.children.length > 0) {
        const child = mergedHolder.children[0] as THREE.Mesh;
        mergedHolder.remove(child);
      }
      createdGeos.forEach((g) => g.dispose());
    };
  }, [rebuildKey]);

  return (
    <group>
      <group ref={rawRef}>{children}</group>
      <group ref={mergedRef} />
    </group>
  );
}
