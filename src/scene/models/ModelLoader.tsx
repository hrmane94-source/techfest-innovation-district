import { Suspense, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useGraphicsQuality } from '../../context';
import { ModelErrorBoundary } from './ModelErrorBoundary';
import type { ModelProps } from '../../types/models';

const configuredTextures = new WeakSet<THREE.Texture>();

function enhanceTextureOnce(tex: THREE.Texture | null | undefined) {
  if (!tex || configuredTextures.has(tex)) return;
  configuredTextures.add(tex);
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
}

/**
 * Safely merges static non-skinned meshes sharing the exact same material & attribute layout
 * to cut high-primitive GLB draw calls dramatically (e.g. NASA Perseverance 252 -> ~50).
 */
function buildBatchedStaticScene(root: THREE.Object3D): THREE.Object3D {
  root.updateMatrixWorld(true);
  const buckets = new Map<string, { material: THREE.Material; geos: THREE.BufferGeometry[] }>();
  const passthrough: THREE.Mesh[] = [];

  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (
      (mesh as THREE.SkinnedMesh).isSkinnedMesh ||
      mesh.morphTargetInfluences ||
      Array.isArray(mesh.material) ||
      !mesh.geometry ||
      !mesh.material
    ) {
      passthrough.push(mesh);
      return;
    }

    const attrs = Object.keys(mesh.geometry.attributes).sort().join(',');
    const indexed = mesh.geometry.index ? 'idx' : 'non';
    const key = `${mesh.material.uuid}|${attrs}|${indexed}`;

    const cloned = mesh.geometry.clone();
    cloned.applyMatrix4(mesh.matrixWorld);

    let entry = buckets.get(key);
    if (!entry) {
      entry = { material: mesh.material, geos: [] };
      buckets.set(key, entry);
    }
    entry.geos.push(cloned);
  });

  if (buckets.size === 0) return root;

  const group = new THREE.Group();
  group.name = `${root.name || 'glb'}-batched`;

  buckets.forEach(({ material, geos }) => {
    if (geos.length === 1) {
      const m = new THREE.Mesh(geos[0], material);
      group.add(m);
    } else {
      const merged = mergeGeometries(geos, false);
      if (merged) {
        geos.forEach((g) => g.dispose());
        group.add(new THREE.Mesh(merged, material));
      } else {
        geos.forEach((g) => group.add(new THREE.Mesh(g, material)));
      }
    }
  });

  passthrough.forEach((mesh) => {
    const cloned = mesh.clone();
    cloned.applyMatrix4(mesh.matrixWorld);
    group.add(cloned);
  });

  return group;
}

/**
 * Inner component that hooks into React Three Fiber's Suspense cache via useGLTF
 */
function ModelContent({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  visible = true,
  castShadow = false,
  receiveShadow = false,
  clone = false,
  onLoad,
}: ModelProps) {
  const gltf = useGLTF(url);
  const { settings } = useGraphicsQuality();

  const effectiveCastShadow = castShadow && settings.shadowCasting === 'all';
  const effectiveReceiveShadow = receiveShadow && settings.shadows;

  const sceneObject = useMemo(() => {
    if (!gltf.scene) return null;
    if (clone) {
      return SkeletonUtils.clone(gltf.scene) as THREE.Object3D;
    }
    if (!gltf.animations || gltf.animations.length === 0) {
      return buildBatchedStaticScene(gltf.scene);
    }
    return gltf.scene;
  }, [gltf.scene, gltf.animations, clone]);

  // Configure shadows & one-time anisotropic filtering
  useEffect(() => {
    if (!sceneObject) return;

    sceneObject.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        node.castShadow = effectiveCastShadow;
        node.receiveShadow = effectiveReceiveShadow;

        const mesh = node as THREE.Mesh;
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((mat) => {
            const std = mat as THREE.MeshStandardMaterial;
            enhanceTextureOnce(std.map);
            enhanceTextureOnce(std.normalMap);
            enhanceTextureOnce(std.roughnessMap);
          });
        }
      }
    });

    onLoad?.(sceneObject);
  }, [sceneObject, effectiveCastShadow, effectiveReceiveShadow, onLoad]);

  if (!sceneObject) return null;

  return (
    <primitive
      object={sceneObject}
      position={position}
      rotation={rotation}
      scale={scale}
      visible={visible}
    />
  );
}

/**
 * ModelLoader — Reusable, high-performance GLTF/GLB 3D asset loader component.
 */
export function ModelLoader({
  url,
  position,
  rotation,
  scale,
  visible,
  castShadow,
  receiveShadow,
  clone = false,
  fallback = null,
  onLoad,
  onError,
}: ModelProps) {
  return (
    <ModelErrorBoundary fallback={fallback} onError={onError}>
      <Suspense fallback={fallback}>
        <ModelContent
          url={url}
          position={position}
          rotation={rotation}
          scale={scale}
          visible={visible}
          castShadow={castShadow}
          receiveShadow={receiveShadow}
          clone={clone}
          onLoad={onLoad}
        />
      </Suspense>
    </ModelErrorBoundary>
  );
}

export default ModelLoader;
