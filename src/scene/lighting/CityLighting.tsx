import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { CITY_COLORS } from '../materials';
import { useDistrict, useGraphicsQuality } from '../../context';

/**
 * CityLighting — Dynamic architectural lighting with adaptive tier optimization
 */
export function CityLighting() {
  const beaconLightRef = useRef<THREE.PointLight>(null);
  const plazaLightRef = useRef<THREE.PointLight>(null);

  const { selectedDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();

  // Lightweight light pulse on essential tower & plaza lights (max 2 point lights for low shader/fragment cost)
  useFrame(({ clock }) => {
    if (!settings.enablePointLights || !settings.enableSecondaryAnimations) return;

    const time = clock.getElapsedTime();
    const isCoreActive = selectedDistrict === 'core';
    const baseBeacon = isCoreActive ? 5.2 : 3.6;

    if (beaconLightRef.current) {
      const pulse = Math.sin(time * 2.0) * 0.4;
      beaconLightRef.current.intensity = THREE.MathUtils.lerp(
        beaconLightRef.current.intensity,
        baseBeacon + pulse,
        0.05
      );
    }
    if (plazaLightRef.current && settings.pointLightCount === 'essential') {
      const basePlaza = isCoreActive ? 3.2 : 1.9;
      const pulse = Math.sin(time * 1.2) * 0.25;
      plazaLightRef.current.intensity = THREE.MathUtils.lerp(
        plazaLightRef.current.intensity,
        basePlaza + pulse,
        0.05
      );
    }
  });

  return (
    <group name="city-lighting">
      {/* 1. Natural Sky/Ground Hemisphere Ambient (Bright Sunny Daylight & Green Turf Bounce) */}
      <hemisphereLight
        args={['#e0f2fe', '#86a88e', 2.2]}
      />

      {/* 2. Soft Ambient Architectural Daylight Fill */}
      <ambientLight color="#e2ecf5" intensity={1.15} />

      {/* 3. Primary Key Directional Sunlight (Warm 5500K Sun with Crisp Shadows across 460m master plan) */}
      <directionalLight
        position={[75, 120, 65]}
        intensity={3.5}
        color="#fffbf0"
        castShadow={settings.shadows}
        shadow-mapSize={settings.shadowMapSize}
        shadow-camera-near={15}
        shadow-camera-far={490}
        shadow-camera-left={-235}
        shadow-camera-right={235}
        shadow-camera-top={235}
        shadow-camera-bottom={-235}
        shadow-bias={-0.0002}
        shadow-normalBias={0.04}
      />

      {/* 4. Opposing Cool Sky Dome Fill Light (Natural Skylight Ambient) */}
      <directionalLight
        position={[-75, 65, -65]}
        intensity={1.6}
        color="#bae6fd"
      />

      {/* 5. Subtle Low-Angle Warm Architectural Edge Fill */}
      <directionalLight
        position={[60, 25, -60]}
        intensity={0.95}
        color="#fde68a"
      />

      {/* 6. Adaptive Accent Lights (capped at 1-2 lights to prevent PBR fragment shader slowdown) */}
      {settings.enablePointLights && (
        <>
          <pointLight
            ref={beaconLightRef}
            position={[0, 62, 0]}
            color={CITY_COLORS.electricCyan}
            distance={settings.tier === 'high' ? 110 : 70}
            decay={2}
            intensity={3.6}
          />

          {settings.pointLightCount === 'essential' && (
            <pointLight
              ref={plazaLightRef}
              position={[0, 3.5, 0]}
              color={CITY_COLORS.primaryBlue}
              distance={75}
              decay={2}
              intensity={2.1}
            />
          )}
        </>
      )}
    </group>
  );
}
