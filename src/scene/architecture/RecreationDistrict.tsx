import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  darkTitaniumMaterial,
  satinTitaniumMaterial,
  glassCurtainMaterial,
  clearGlassMaterial,
  cyanGlowMaterial,
  whiteGlowMaterial,
  crosswalkMarkingMaterial,
  azureWaterMaterial,
  warmStoneMaterial,
  teakTimberMaterial,
  campusTurfMaterial,
  warmPlazaPavingMaterial,
  athleticTrackMaterial,
  sportsCourtBlueMaterial,
  sportsCourtGreenMaterial,
  sportsLineWhiteMaterial,
  campusLawnMaterial,
  naturalFoliagePrimaryMaterial,
  naturalFoliageSecondaryMaterial,
  treeBarkMaterial,
  softSilverMaterial,
  titaniumStructuralMaterial,
  floweringLavenderMaterial,
  floweringGoldMaterial,
  floweringMagentaMaterial,
  brushedAlloyMaterial,
  sandstoneMaterial,
  clearLobbyGlassMaterial,
  warmGlowMaterial,
} from '../materials';
import { useDistrict, useGraphicsQuality } from '../../context';

export interface RecreationDistrictProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * RecreationDistrict — District F: Recreation & Campus Lake District
 *
 * Architecture & Landscape:
 * 1. Campus Lake — Expansive reflective water basin with stone shoreline, timber boardwalk & illuminated fountain jets
 * 2. Terraced Lakeside Amphitheater for outdoor gatherings and evening performances
 * 3. Sports Complex & Multi-Sport Arena (sweeping aerodynamic vaulted roof)
 * 4. Outdoor Athletic Courts (basketball & tennis resilient blue/cyan surface with court markings)
 * 5. Botanical Green Belt & Perimeter Jogging Track
 */
export function RecreationDistrict({
  position = [10, 0, 62],
  rotation = 0,
}: RecreationDistrictProps) {
  const { selectedDistrict, hoveredDistrict, selectDistrict, setHoveredDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const isSelected = selectedDistrict === 'recreation';
  const isHovered = hoveredDistrict === 'recreation';

  const fountainsRef = useRef<THREE.Group>(null);

  // Animated subtle pulse on fountain jets
  useFrame(({ clock }) => {
    if (!fountainsRef.current || !settings.enableSecondaryAnimations) return;
    const t = clock.getElapsedTime();
    fountainsRef.current.children.forEach((child, i) => {
      const scaleY = 1 + 0.25 * Math.sin(t * 3 + i * 1.5);
      child.scale.set(1, scaleY, 1);
    });
  });

  // Fountain jet positions along the lake centerline
  const fountainPositions = useMemo(
    () => [
      [-10, 0, 0],
      [-2, 0, 0],
      [6, 0, 0],
    ],
    []
  );

  return (
    <group
      name="district-f-recreation"
      position={position}
      rotation={[0, rotation, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHoveredDistrict('recreation');
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHoveredDistrict(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('recreation');
      }}
    >
      {/* ── SELECTION HOLOGRAPHIC RING ── */}
      {(isSelected || isHovered) && (
        <group position={[0, 0.98, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[32.5, 33.5, 48]} />
            <meshBasicMaterial
              color="#10B981"
              transparent
              opacity={isSelected ? 0.85 : 0.4}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[33.8, 34.2, 48]} />
            <meshBasicMaterial
              color="#34D399"
              transparent
              opacity={isSelected ? 0.5 : 0.25}
            />
          </mesh>
        </group>
      )}

      {/* ══════════════════════════════════════════════════════════════
          1. CAMPUS LAKE WATER BASIN & PROMENADE
          Location: [-14, 0, 0] -> Grounded at Y=0.00 (No burying podium!)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-14, 0, 0]}>
        {/* Sunken Lake Liner Bed */}
        <mesh position={[0, 0.05, 0]} material={darkTitaniumMaterial} receiveShadow>
          <boxGeometry args={[38, 0.1, 22]} />
        </mesh>

        {/* Realistic PBR Azure Water Surface (proud at y=0.16) */}
        <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]} material={azureWaterMaterial}>
          <planeGeometry args={[36.8, 20.8]} />
        </mesh>

        {/* Natural Warm Stone Coping Shoreline Perimeter (top at 0.30) */}
        <mesh position={[0, 0.15, 10.6]} material={warmStoneMaterial} receiveShadow>
          <boxGeometry args={[38.2, 0.3, 0.8]} />
        </mesh>
        <mesh position={[0, 0.15, -10.6]} material={warmStoneMaterial} receiveShadow>
          <boxGeometry args={[38.2, 0.3, 0.8]} />
        </mesh>
        <mesh position={[-18.7, 0.15, 0]} material={warmStoneMaterial} receiveShadow>
          <boxGeometry args={[0.8, 0.3, 22.0]} />
        </mesh>
        <mesh position={[18.7, 0.15, 0]} material={warmStoneMaterial} receiveShadow>
          <boxGeometry args={[0.8, 0.3, 22.0]} />
        </mesh>

        {/* Kinetic Aerated Fountain Spray Jets */}
        <group ref={fountainsRef} position={[0, 0.17, 0]}>
          {fountainPositions.map(([fx, , fz], fIdx) => (
            <group key={`fountain-jet-${fIdx}`} position={[fx, 0, fz]}>
              {/* Fountain Water Aeration Ripple Rings */}
              <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.6, 1.4, 24]} />
                <meshStandardMaterial
                  color="#dbeafe"
                  roughness={0.15}
                  metalness={0.1}
                  transparent
                  opacity={0.65}
                />
              </mesh>
              <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.6, 2.2, 24]} />
                <meshStandardMaterial
                  color="#eff6ff"
                  roughness={0.2}
                  metalness={0.05}
                  transparent
                  opacity={0.35}
                />
              </mesh>
              {/* Fountain Nozzle Base */}
              <mesh position={[0, 0.15, 0]} material={darkTitaniumMaterial}>
                <cylinderGeometry args={[0.5, 0.6, 0.3, 8]} />
              </mesh>
              {/* Vertical Aerated Spray Column */}
              <mesh position={[0, 1.8, 0]}>
                <cylinderGeometry args={[0.08, 0.26, 3.2, 8]} />
                <meshStandardMaterial
                  color="#dbeafe"
                  roughness={0.18}
                  metalness={0.04}
                  transparent
                  opacity={0.80}
                />
              </mesh>
              {/* Aerated Water Plume Crown */}
              <mesh position={[0, 3.4, 0]}>
                <sphereGeometry args={[0.42, 8, 8]} />
                <meshStandardMaterial
                  color="#eff6ff"
                  roughness={0.12}
                  metalness={0.02}
                  transparent
                  opacity={0.88}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Teak Timber Lake Boardwalk Pier (Elevated clearly over water at y=0.34) */}
        <group position={[8, 0.34, 6]}>
          <mesh material={teakTimberMaterial} receiveShadow castShadow={shouldCastShadow}>
            <boxGeometry args={[4.5, 0.2, 8.5]} />
          </mesh>
          {/* Submerged Teak Timber Structural Pilings reaching lake bed */}
          {[-1.8, 1.8].map((px, pIdx) =>
            [-3.5, 0, 3.5].map((pz, zIdx) => (
              <mesh key={`pier-pile-${pIdx}-${zIdx}`} position={[px, -0.18, pz]} material={teakTimberMaterial}>
                <cylinderGeometry args={[0.1, 0.12, 0.35, 6]} />
              </mesh>
            ))
          )}
          {/* Glass Safety Railings on Boardwalk */}
          <mesh position={[-2.2, 0.45, 0]} material={clearGlassMaterial}>
            <boxGeometry args={[0.06, 0.7, 8.4]} />
          </mesh>
          <mesh position={[2.2, 0.45, 0]} material={clearGlassMaterial}>
            <boxGeometry args={[0.06, 0.7, 8.4]} />
          </mesh>
          <mesh position={[0, 0.45, -4.2]} material={clearGlassMaterial}>
            <boxGeometry args={[4.4, 0.7, 0.06]} />
          </mesh>
          {/* Boardwalk Viewing Benches in Teak Timber */}
          <mesh position={[0, 0.28, -3.2]} material={teakTimberMaterial}>
            <boxGeometry args={[2.5, 0.35, 0.5]} />
          </mesh>
        </group>

        {/* Lakeside Terraced Amphitheater Tiers (North Shore Bank) */}
        <group position={[0, 0.18, -11.6]}>
          {[0, 1, 2].map((tier) => (
            <mesh
              key={`lake-tier-${tier}`}
              position={[0, tier * 0.35, -tier * 1.1]}
              material={warmStoneMaterial}
              receiveShadow
            >
              <boxGeometry args={[26 - tier * 3, 0.35, 1.2]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          2. SPORTS COMPLEX & MULTI-SPORT ARENA
          Location: [20, 0.9, 11] -> Sits flush on recreation-platform [30, 0.45, 73]
      ══════════════════════════════════════════════════════════════ */}
      <group position={[20, 0.9, 11]}>
        {/* Foundation Plinth */}
        <mesh position={[0, 0.35, 0]} material={warmStoneMaterial} receiveShadow castShadow>
          <boxGeometry args={[21, 0.7, 16.5]} />
        </mesh>

        {/* Main Vaulted Arena Massing in Warm Stone */}
        <mesh position={[0, 6.2, 0]} material={warmStoneMaterial} receiveShadow castShadow>
          <boxGeometry args={[19.5, 11.0, 15.0]} />
        </mesh>

        {/* Aerodynamic Sweeping Curved Roof Barrel Structure */}
        <mesh
          position={[0, 11.7, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={satinTitaniumMaterial}
          castShadow
        >
          <cylinderGeometry args={[7.7, 7.7, 20, 24, 1, false, 0, Math.PI]} />
        </mesh>
        {/* External Structural Titanium Arch Ribs */}
        {[-8.0, -4.0, 0, 4.0, 8.0].map((xOffset) => (
          <mesh
            key={`arena-arch-rib-${xOffset}`}
            position={[xOffset, 11.7, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={darkTitaniumMaterial}
            castShadow
          >
            <cylinderGeometry args={[7.92, 7.92, 0.42, 24, 1, false, 0, Math.PI]} />
          </mesh>
        ))}
        <mesh position={[0, 19.65, 0]} material={cyanGlowMaterial}>
          <boxGeometry args={[19.8, 0.12, 0.25]} />
        </mesh>

        {/* Clear Glazed Clerestory Ribbon */}
        <mesh position={[0, 10.2, 7.55]} material={glassCurtainMaterial}>
          <boxGeometry args={[17.5, 2.2, 0.15]} />
        </mesh>
        <mesh position={[0, 10.2, -7.55]} material={glassCurtainMaterial}>
          <boxGeometry args={[17.5, 2.2, 0.15]} />
        </mesh>

        {/* Grand Sports Complex Entrance Portico (West facing lake) */}
        <mesh position={[-9.8, 3.8, 0]} material={clearGlassMaterial}>
          <boxGeometry args={[0.2, 6.5, 8]} />
        </mesh>
        <mesh position={[-10.6, 7.2, 0]} material={teakTimberMaterial} castShadow>
          <boxGeometry args={[2.2, 0.5, 9.5]} />
        </mesh>
        {[-3.8, 3.8].map((zCol) => (
          <mesh
            key={`portico-col-${zCol}`}
            position={[-11.5, 3.6, zCol]}
            material={darkTitaniumMaterial}
            castShadow
          >
            <cylinderGeometry args={[0.16, 0.16, 7.2, 8]} />
          </mesh>
        ))}
        <mesh position={[-10.6, 7.5, 0]} material={whiteGlowMaterial}>
          <boxGeometry args={[0.2, 0.6, 7.0]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. OUTDOOR ATHLETIC COURTS (BASKETBALL & TENNIS)
          Location: [18, 0, -17] & [18, 0, -5] -> Unburied at Y=0.00!
      ══════════════════════════════════════════════════════════════ */}
      <group position={[18, 0, -17]}>
        {/* Basketball Court Foundation Bed */}
        <mesh position={[0, 0.09, 0]} material={darkTitaniumMaterial} receiveShadow>
          <boxGeometry args={[14.8, 0.18, 10.8]} />
        </mesh>

        {/* Resilient Athletic Court Surface (Electric Cyan/Blue, y=0.19) */}
        <mesh position={[0, 0.19, 0]} rotation={[-Math.PI / 2, 0, 0]} material={sportsCourtBlueMaterial} receiveShadow>
          <planeGeometry args={[14.0, 10.0]} />
        </mesh>

        {/* Court Boundary Lines (y=0.205, crisp & no Z-fighting) */}
        <mesh position={[0, 0.205, 0]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[13.2, 0.015, 0.1]} />
        </mesh>
        <mesh position={[0, 0.205, 0]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[0.1, 0.015, 9.2]} />
        </mesh>
        <mesh position={[0, 0.205, 4.6]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[13.2, 0.015, 0.08]} />
        </mesh>
        <mesh position={[0, 0.205, -4.6]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[13.2, 0.015, 0.08]} />
        </mesh>
        <mesh position={[0, 0.202, 0]} rotation={[-Math.PI / 2, 0, 0]} material={sportsLineWhiteMaterial}>
          <ringGeometry args={[1.6, 1.72, 24]} />
        </mesh>

        {/* Basketball Hoops / Stanchions */}
        {[-6.4, 6.4].map((hx, hIdx) => (
          <group key={`court-hoop-${hIdx}`} position={[hx, 0.18, 0]}>
            <mesh position={[0, 2.0, 0]} material={darkTitaniumMaterial}>
              <cylinderGeometry args={[0.08, 0.1, 4.0, 8]} />
            </mesh>
            <mesh position={[hx > 0 ? -0.4 : 0.4, 3.6, 0]} material={clearGlassMaterial}>
              <boxGeometry args={[0.08, 1.0, 1.6]} />
            </mesh>
            <mesh position={[hx > 0 ? -0.85 : 0.85, 3.3, 0]} material={cyanGlowMaterial}>
              <boxGeometry args={[0.45, 0.05, 0.45]} />
            </mesh>
          </group>
        ))}

        {/* Spectator Court Teak Benches */}
        <mesh position={[0, 0.26, 5.8]} material={teakTimberMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[8, 0.32, 0.55]} />
        </mesh>

        {/* Adjacent Tennis Court (Green Acrylic Surface, South of Basketball at local +12) */}
        <group position={[0, 0, 12]}>
          <mesh position={[0, 0.09, 0]} material={darkTitaniumMaterial} receiveShadow>
            <boxGeometry args={[14.8, 0.18, 10.8]} />
          </mesh>
          <mesh position={[0, 0.19, 0]} rotation={[-Math.PI / 2, 0, 0]} material={sportsCourtGreenMaterial} receiveShadow>
            <planeGeometry args={[14.0, 10.0]} />
          </mesh>
          {/* Tennis Net */}
          <mesh position={[0, 0.65, 0]} material={crosswalkMarkingMaterial}>
            <boxGeometry args={[0.08, 0.9, 10.2]} />
          </mesh>
          {/* White Court Boundaries */}
          <mesh position={[0, 0.205, 4.6]} material={sportsLineWhiteMaterial}>
            <boxGeometry args={[13.2, 0.015, 0.08]} />
          </mesh>
          <mesh position={[0, 0.205, -4.6]} material={sportsLineWhiteMaterial}>
            <boxGeometry args={[13.2, 0.015, 0.08]} />
          </mesh>
        </group>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. BOTANICAL GREEN LAWNS & PROMENADE TREES
          Location: [-14, 0, 14] -> Grounded at Y=0.00, turf proud above border
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-14, 0, 14]}>
        {/* Lower Travertine Border Curb (Y [0.00..0.07]) */}
        <mesh position={[0, 0.035, 0]} material={warmPlazaPavingMaterial} receiveShadow>
          <boxGeometry args={[34.4, 0.07, 6.4]} />
        </mesh>
        {/* Turf Pad Proud Above Curb (Y [0.02..0.12]) */}
        <mesh position={[0, 0.07, 0]} material={campusTurfMaterial} receiveShadow>
          <boxGeometry args={[34, 0.1, 6]} />
        </mesh>

        {/* Botanical Flower Borders */}
        <mesh position={[0, 0.2, 2.5]} material={floweringGoldMaterial}>
          <boxGeometry args={[32, 0.2, 0.6]} />
        </mesh>
        <mesh position={[0, 0.2, -2.5]} material={floweringMagentaMaterial}>
          <boxGeometry args={[32, 0.2, 0.6]} />
        </mesh>

        {/* Shaded Promenade Teak Benches */}
        {[-12, -4, 4, 12].map((bx, bIdx) => (
          <mesh
            key={`lakeside-bench-${bIdx}`}
            position={[bx, 0.28, 0]}
            material={teakTimberMaterial}
            castShadow={shouldCastShadow}
          >
            <boxGeometry args={[2.4, 0.35, 0.6]} />
          </mesh>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          5. EXPANDED SPORTS & ATHLETICS PARK (Facility E)
          Location: [38, 0, 62] relative -> World [48, 0, 124]
          Grounded at Y=0.00, clear of Mid Ring, Outer Parkway & berms
      ══════════════════════════════════════════════════════════════ */}
      <group position={[38, 0, 62]} name="campus-athletics-stadium">
        {/* Stadium Foundation Bed (Y [0.00..0.40]) */}
        <mesh position={[0, 0.2, 0]} material={darkTitaniumMaterial} receiveShadow>
          <boxGeometry args={[48, 0.4, 38]} />
        </mesh>
        <mesh position={[0, 0.36, 0]} material={softSilverMaterial}>
          <boxGeometry args={[48.4, 0.08, 38.4]} />
        </mesh>

        {/* 400m Synthetic Red Running Track (Y [0.42..0.46]) */}
        <mesh position={[0, 0.44, 0]} material={athleticTrackMaterial} receiveShadow>
          <boxGeometry args={[44, 0.04, 34]} />
        </mesh>

        {/* Infield Natural Green Soccer / Football Pitch (Y [0.47..0.50]) */}
        <mesh position={[0, 0.485, 0]} material={campusLawnMaterial} receiveShadow>
          <boxGeometry args={[34, 0.03, 24]} />
        </mesh>

        {/* White Running Track Lane Dividers (proud above track at Y=0.468) */}
        {[-16.8, -14.8, 14.8, 16.8].map((lx, idx) => (
          <mesh key={`track-lane-x-${idx}`} position={[lx, 0.468, 0]} material={sportsLineWhiteMaterial}>
            <boxGeometry args={[0.08, 0.012, 33.6]} />
          </mesh>
        ))}
        {[-11.8, 11.8].map((lz, idx) => (
          <mesh key={`track-lane-z-${idx}`} position={[0, 0.468, lz]} material={sportsLineWhiteMaterial}>
            <boxGeometry args={[43.6, 0.012, 0.08]} />
          </mesh>
        ))}

        {/* Infield Pitch White Boundary Lines (proud above grass at Y=0.508) */}
        <mesh position={[0, 0.508, 11.8]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[33.6, 0.012, 0.1]} />
        </mesh>
        <mesh position={[0, 0.508, -11.8]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[33.6, 0.012, 0.1]} />
        </mesh>
        <mesh position={[16.8, 0.508, 0]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[0.1, 0.012, 23.6]} />
        </mesh>
        <mesh position={[-16.8, 0.508, 0]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[0.1, 0.012, 23.6]} />
        </mesh>
        <mesh position={[0, 0.508, 0]} material={sportsLineWhiteMaterial}>
          <boxGeometry args={[0.1, 0.012, 23.6]} />
        </mesh>
        <mesh position={[0, 0.512, 0]} rotation={[-Math.PI / 2, 0, 0]} material={sportsLineWhiteMaterial}>
          <ringGeometry args={[3.2, 3.32, 24]} />
        </mesh>

        {/* Goal Posts on East & West Ends */}
        {[-16.8, 16.8].map((gx, idx) => (
          <group key={`goal-${idx}`} position={[gx, 0.5, 0]}>
            <mesh position={[0, 1.2, -2.5]} material={whiteGlowMaterial}>
              <cylinderGeometry args={[0.06, 0.06, 2.4, 8]} />
            </mesh>
            <mesh position={[0, 1.2, 2.5]} material={whiteGlowMaterial}>
              <cylinderGeometry args={[0.06, 0.06, 2.4, 8]} />
            </mesh>
            <mesh position={[0, 2.4, 0]} material={whiteGlowMaterial}>
              <boxGeometry args={[0.12, 0.12, 5.0]} />
            </mesh>
          </group>
        ))}

        {/* Covered Spectator Grandstand Pavilion (South flank) */}
        <group position={[0, 0.4, 19.5]}>
          {[0, 1, 2, 3].map((tier) => (
            <mesh
              key={`stadium-tier-${tier}`}
              position={[0, tier * 0.45 + 0.25, tier * 0.9]}
              material={warmStoneMaterial}
              receiveShadow
            >
              <boxGeometry args={[32, 0.45, 1.0]} />
            </mesh>
          ))}
          <mesh position={[0, 4.2, 1.8]} material={titaniumStructuralMaterial} castShadow>
            <boxGeometry args={[34, 0.4, 5.5]} />
          </mesh>
          {[-14, -7, 0, 7, 14].map((colX, idx) => (
            <mesh key={`grandstand-col-${idx}`} position={[colX, 2.1, 4.2]} material={darkTitaniumMaterial}>
              <cylinderGeometry args={[0.1, 0.12, 4.2, 8]} />
            </mesh>
          ))}
        </group>

        {/* Four Stadium Floodlight Masts */}
        {[
          [-22, -18],
          [22, -18],
          [-22, 18],
          [22, 18],
        ].map(([lx, lz], idx) => (
          <group key={`stadium-light-${idx}`} position={[lx, 0.4, lz]}>
            <mesh position={[0, 6, 0]} material={darkTitaniumMaterial} castShadow={shouldCastShadow}>
              <cylinderGeometry args={[0.15, 0.25, 12, 8]} />
            </mesh>
            <mesh position={[0, 12.2, 0]} material={brushedAlloyMaterial}>
              <boxGeometry args={[1.8, 0.8, 0.8]} />
            </mesh>
            <mesh position={[0, 12.2, lz > 0 ? -0.42 : 0.42]} material={whiteGlowMaterial}>
              <boxGeometry args={[1.6, 0.6, 0.05]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          6. BOTANICAL GARDENS, WETLAND PROMENADE & GLASS CONSERVATORY
          Location: [-38, 0, 58] relative -> World [-28, 0, 120]
          Grounded at Y=0.00, Conservatory outside water basin, zero berms!
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-38, 0, 58]} name="campus-botanical-gardens">
        {/* Meandering Wetland Water Liner Bed */}
        <mesh position={[0, 0.05, 0]} material={darkTitaniumMaterial} receiveShadow>
          <cylinderGeometry args={[18.2, 19.0, 0.1, 32]} />
        </mesh>
        {/* Azure Wetland Water Surface (proud at Y=0.16) */}
        <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]} material={azureWaterMaterial}>
          <circleGeometry args={[17.8, 36]} />
        </mesh>
        {/* 3D Stone Coping Shoreline Rim (extruded ring wall around water) */}
        <mesh position={[0, 0.15, 0]} material={warmStoneMaterial} receiveShadow>
          <cylinderGeometry args={[18.6, 18.8, 0.3, 36, 1, true]} />
        </mesh>
        <mesh position={[0, 0.30, 0]} rotation={[-Math.PI / 2, 0, 0]} material={warmStoneMaterial}>
          <ringGeometry args={[17.8, 18.6, 36]} />
        </mesh>

        {/* Water Lily Pads floating slightly above water */}
        {[
          [-6, 4],
          [-4, 8],
          [5, -3],
          [8, 2],
          [-8, -6],
        ].map(([px, pz], idx) => (
          <mesh key={`lily-${idx}`} position={[px, 0.17, pz]} rotation={[-Math.PI / 2, 0, idx * 0.7]} material={campusTurfMaterial}>
            <circleGeometry args={[0.7, 12]} />
          </mesh>
        ))}

        {/* Winding Timber Boardwalk elevated cleanly across Wetlands at Y=0.36 */}
        <group position={[0, 0.36, 0]}>
          <mesh material={teakTimberMaterial} receiveShadow castShadow={shouldCastShadow}>
            <boxGeometry args={[3.2, 0.18, 36]} />
          </mesh>
          {[-1.55, 1.55].map((rx, idx) => (
            <mesh key={`b-rail-${idx}`} position={[rx, 0.45, 0]} material={clearGlassMaterial}>
              <boxGeometry args={[0.05, 0.7, 35.8]} />
            </mesh>
          ))}
          {[-14, -7, 0, 7, 14].map((pz, idx) => (
            <mesh key={`piling-${idx}`} position={[0, -0.18, pz]} material={teakTimberMaterial}>
              <cylinderGeometry args={[0.12, 0.14, 0.36, 6]} />
            </mesh>
          ))}
        </group>

        {/* Hexagonal Botanical Glass Conservatory Pavilion (Positioned on NE solid shore outside R=18.6) */}
        <group position={[23.5, 0, -9]}>
          {/* Sandstone Plinth */}
          <mesh position={[0, 0.35, 0]} material={sandstoneMaterial} receiveShadow castShadow>
            <cylinderGeometry args={[7.2, 7.5, 0.7, 6]} />
          </mesh>
          <mesh position={[0, 4.5, 0]} material={clearLobbyGlassMaterial}>
            <cylinderGeometry args={[6.5, 6.8, 7.5, 6]} />
          </mesh>
          <mesh position={[0, 8.8, 0]} material={titaniumStructuralMaterial} castShadow>
            <coneGeometry args={[6.8, 3.2, 6]} />
          </mesh>
          <mesh position={[0, 3.5, 0]} material={warmGlowMaterial}>
            <cylinderGeometry args={[4.5, 4.5, 4.0, 6]} />
          </mesh>
          <mesh position={[0, 11.2, 0]} material={softSilverMaterial}>
            <cylinderGeometry args={[0.08, 0.14, 2.5, 8]} />
          </mesh>
        </group>

        {/* Botanical Garden Tree Clusters (Clear of Pond & Conservatory) */}
        {[
          [-18, -14],
          [-20, 10],
          [14, 17],
          [-6, 20],
        ].map(([tx, tz], idx) => (
          <group key={`botanical-tree-${idx}`} position={[tx, 0, tz]}>
            <mesh position={[0, 1.6, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
              <cylinderGeometry args={[0.15, 0.28, 3.2, 8]} />
            </mesh>
            <mesh position={[0, 3.8, 0]} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
              <sphereGeometry args={[1.6, 16, 14]} />
            </mesh>
            <mesh position={[0.5, 3.2, 0.4]} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
              <sphereGeometry args={[1.2, 14, 12]} />
            </mesh>
          </group>
        ))}

        {/* Lavender Flower Bed along the West Shore Bank */}
        <mesh position={[-20.5, 0.15, -3]} material={floweringLavenderMaterial} receiveShadow>
          <boxGeometry args={[2.4, 0.25, 14]} />
        </mesh>
      </group>
    </group>
  );
}

export default RecreationDistrict;
