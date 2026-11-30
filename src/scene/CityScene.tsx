import { Suspense } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGraphicsQuality } from '../context';
import { CityEnvironment } from './environment/CityEnvironment';
import { CityLighting } from './lighting/CityLighting';
import { CityCamera } from './camera/CityCamera';
import { CityGround } from './environment/CityGround';
import { CityRoads } from './environment/CityRoads';
import { DistrictPlaza } from './landmarks/DistrictPlaza';
import { CentralLandmark } from './architecture/CentralLandmark';
import { InnovationDistrict } from './landmarks/InnovationDistrict';
import { CampusPedestriansInstanced, CampusAmenitiesInstanced } from './life';
import { performanceProfiler } from '../utils/performanceProfiler';

function ProfilerFrameHook() {
  useFrame(({ gl }) => {
    performanceProfiler.recordFrame(gl);
  });
  return null;
}

export interface CitySceneProps {
  className?: string;
}

const INITIAL_CAMERA = {
  position: [142, 168, 162] as [number, number, number],
  fov: 50,
  near: 0.5,
  far: 1200,
};

const GL_CONFIG = {
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance' as const,
  stencil: false,
  depth: true,
  toneMapping: THREE.ACESFilmicToneMapping,
  toneMappingExposure: 1.40,
};

const SHADOW_MAP_CONFIG = { type: THREE.PCFSoftShadowMap };
const DEFAULT_CAMERA_TARGET: [number, number, number] = [0, 20, 0];

/**
 * CityScene — Master React Three Fiber 3D Canvas with Adaptive Graphics Tiers
 */
export function CityScene({ className }: CitySceneProps) {
  const { settings } = useGraphicsQuality();

  return (
    <div className={`relative w-full h-full overflow-hidden ${className ?? ''}`}>
      <Canvas
        shadows={settings.shadows ? SHADOW_MAP_CONFIG : false}
        camera={INITIAL_CAMERA}
        gl={GL_CONFIG}
        dpr={settings.dpr}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.40;
          gl.outputColorSpace = THREE.SRGBColorSpace;
          if (gl.shadowMap) {
            gl.shadowMap.type = THREE.PCFSoftShadowMap;
          }
        }}
        className="w-full h-full"
      >
        <ProfilerFrameHook />
        <Suspense fallback={null}>
          {/* Atmospheric Environment & Fog */}
          <CityEnvironment />

          {/* Architectural Key, Hemisphere Ambient, Rim & Accent Lighting */}
          <CityLighting />

          {/* Wide-Angle Aerial/Isometric Camera Rig */}
          <CityCamera target={DEFAULT_CAMERA_TARGET} />

          {/* City Foundations & Ground Podiums */}
          <CityGround />

          {/* Arterial Roads, Skyways & Transit Pulses */}
          <CityRoads />

          {/* Central Public Plaza & Telemetry Pylons */}
          <DistrictPlaza />

          {/* Visually Dominant Monumental Techfest Tower */}
          <CentralLandmark />

          {/* Master 6 Innovation Districts Ecosystem */}
          <InnovationDistrict />

          {/* Living Campus Population (160+ people in 2 draw calls) */}
          <CampusPedestriansInstanced />

          {/* Living Campus Infrastructure: Autonomous Shuttles, Monuments & Bike Stations */}
          <CampusAmenitiesInstanced />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default CityScene;
