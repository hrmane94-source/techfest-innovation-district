import { useMemo } from 'react';
import {
  warmBeigeMaterial,
  naturalTimberMaterial,
  sageGreenMaterial,
  warmGlazingMaterial,
  darkTitaniumMaterial,
  brushedAlloyMaterial,
  clearGlassMaterial,
  warmGlowMaterial,
  whiteGlowMaterial,
  softSilverMaterial,
  solarPanelMaterial,
  sandstoneMaterial,
  campusLawnMaterial,
  naturalFoliagePrimaryMaterial,
  treeBarkMaterial,
  campusWoodBenchMaterial,
  floweringGoldMaterial,
} from '../materials';
import { useGraphicsQuality, useDistrict } from '../../context';
import { StaticMergeGroup } from '../utils/StaticMergeGroup';

export interface StudentResidentialVillageProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * StudentResidentialVillage — Distributed Residential Colleges & Social Quads
 * Milestone 8 Master Plan: Facility F
 *
 * Architecture & Features:
 * 1. Eastgate Graduate College: 7-story stepped living block with modular balconies & timber louvers
 * 2. Twin 4-story Undergraduate Garden Halls with sage green accents & study bays
 * 3. 1-story Student Dining & Social Pavilion with outdoor barbecue terrace
 * 4. Shared Central Quadrangle with recreation lawns, game tables & shaded study hammocks
 * 5. Pedestrian connections linking eastward to campus sports & recreation
 */
export function StudentResidentialVillage({
  position = [134, 0, 30],
  rotation = 0.05,
}: StudentResidentialVillageProps) {
  const { settings } = useGraphicsQuality();
  const { selectedDistrict, selectDistrict } = useDistrict();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const castGeneralShadow = settings.shadowCasting !== 'none';
  const isSelected = selectedDistrict === 'residential-village';

  // Modular student balconies for 7-story Graduate College (Floors 2 to 6)
  const gradBalconies = useMemo(
    () => [3.8, 6.8, 9.8, 12.8, 15.8],
    []
  );

  // Outdoor picnic & dining tables (placed on open South outdoor deck outside Dining Hall)
  const picnicTables = useMemo(
    () => [
      [-4.5, 6.4],
      [-1.5, 6.4],
      [1.5, 6.4],
      [4.5, 6.4],
    ],
    []
  );

  return (
    <group
      name="student-residential-village"
      position={position}
      rotation={[0, rotation, 0]}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('residential-village');
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* ── SELECTION HOLOGRAPHIC RING ── */}
      {isSelected && (
        <group position={[0, 0.98, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[29.5, 30.8, 48]} />
            <meshBasicMaterial color="#F59E0B" transparent opacity={0.85} />
          </mesh>
        </group>
      )}

      <StaticMergeGroup rebuildKey={`${settings.shadowCasting}-${settings.shadows}`}>

      {/* ══════════════════════════════════════════════════════════════
          1. FOUNDATION PODIUM & RESIDENTIAL BED
      ══════════════════════════════════════════════════════════════ */}
      <mesh position={[0, 0.45, 0]} material={darkTitaniumMaterial} receiveShadow={settings.shadows}>
        <boxGeometry args={[56, 0.9, 48]} />
      </mesh>
      <mesh position={[0, 0.84, 0]} material={softSilverMaterial}>
        <boxGeometry args={[56.5, 0.08, 48.5]} />
      </mesh>

      {/* ══════════════════════════════════════════════════════════════
          2. EASTGATE GRADUATE COLLEGE (7-Story Stepped Living Block)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-15, 0.9, -13]}>
        <mesh position={[0, 10.5, 0]} material={warmBeigeMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
          <boxGeometry args={[18, 21, 14]} />
        </mesh>
        <mesh position={[2, 21.5, 0]} material={warmGlazingMaterial}>
          <boxGeometry args={[12, 3.2, 12]} />
        </mesh>
        <mesh position={[2, 23.2, 0]} material={naturalTimberMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[13, 0.4, 13]} />
        </mesh>

        {/* Modular Balcony Trays & Railings on South Facade */}
        {gradBalconies.map((by, idx) => (
          <group key={`grad-balcony-${idx}`} position={[0, by, 7.4]}>
            {/* Balcony Slab */}
            <mesh material={naturalTimberMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[15, 0.35, 1.6]} />
            </mesh>
            {/* Glass Guardrail */}
            <mesh position={[0, 0.6, 0.75]} material={clearGlassMaterial}>
              <boxGeometry args={[14.8, 0.9, 0.06]} />
            </mesh>
            {/* Balcony Dividers */}
            {[-5, 0, 5].map((dx, dIdx) => (
              <mesh key={`div-${dIdx}`} position={[dx, 0.9, 0]} material={warmBeigeMaterial}>
                <boxGeometry args={[0.2, 1.5, 1.4]} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Vertical Timber Louver Screen on West Elevation */}
        <mesh position={[-9.1, 10.5, 0]} material={naturalTimberMaterial}>
          <boxGeometry args={[0.25, 19, 8]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. LAKESIDE UNDERGRADUATE GARDEN HALLS (Twin 4-Story Blocks)
          Sage Green Accents, Colonnaded Portico & Study Bays
      ══════════════════════════════════════════════════════════════ */}
      {/* Garden Hall North (Clear of courtyard trees) */}
      <group position={[15.5, 0.9, 13]}>
        <mesh position={[0, 7, 0]} material={warmBeigeMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
          <boxGeometry args={[16, 14, 11]} />
        </mesh>
        {/* Sage Green Accent Panels */}
        <mesh position={[0, 7, 5.6]} material={sageGreenMaterial}>
          <boxGeometry args={[14, 12.5, 0.2]} />
        </mesh>
        {/* Large Window Openings */}
        {[-3.5, 3.5].map((wx, idx) => (
          <mesh key={`win-n-${idx}`} position={[wx, 7, 5.75]} material={warmGlazingMaterial}>
            <boxGeometry args={[4.2, 11, 0.2]} />
          </mesh>
        ))}
        {/* Rooftop Solar Pergola */}
        <mesh position={[0, 14.3, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[14, 0.2, 9]} />
        </mesh>
      </group>

      {/* Garden Hall South */}
      <group position={[-14, 0.9, 14]}>
        <mesh position={[0, 6, 0]} material={warmBeigeMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
          <boxGeometry args={[16, 12, 11]} />
        </mesh>
        <mesh position={[0, 6, -5.6]} material={sageGreenMaterial}>
          <boxGeometry args={[14, 10.5, 0.2]} />
        </mesh>
        {/* Ground Floor Colonnaded Study Walkway */}
        <mesh position={[0, 1.8, 5.8]} material={naturalTimberMaterial}>
          <boxGeometry args={[15, 3.6, 1.4]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. STUDENT DINING & SOCIAL PAVILION (1-Story Glazed Block)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[14, 0.9, -14]}>
        {/* Glazed Dining Pavilion Body */}
        <mesh position={[0, 2.5, 0]} material={clearGlassMaterial}>
          <boxGeometry args={[14, 5.0, 9]} />
        </mesh>
        {/* Timber Roof Canopy with Overhang */}
        <mesh position={[0, 5.2, 0]} material={naturalTimberMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[15.5, 0.45, 10.5]} />
        </mesh>
        {/* Interior Warm Cafe Glow */}
        <mesh position={[0, 2.2, 0]} material={warmGlowMaterial}>
          <boxGeometry args={[12, 0.2, 7]} />
        </mesh>
        {/* Outdoor Timber Dining Deck (Extends South for outdoor picnic area) */}
        <mesh position={[0, 0.06, 2.0]} material={naturalTimberMaterial} receiveShadow>
          <boxGeometry args={[15, 0.12, 13.5]} />
        </mesh>
        {/* Picnic Tables (Strictly outside Dining Pavilion on South open deck) */}
        {picnicTables.map(([tx, tz], idx) => (
          <group key={`picnic-${idx}`} position={[tx, 0.12, tz]}>
            <mesh position={[0, 0.45, 0]} material={campusWoodBenchMaterial}>
              <boxGeometry args={[1.6, 0.1, 0.9]} />
            </mesh>
            <mesh position={[0, 0.25, -0.6]} material={campusWoodBenchMaterial}>
              <boxGeometry args={[1.6, 0.1, 0.3]} />
            </mesh>
            <mesh position={[0, 0.25, 0.6]} material={campusWoodBenchMaterial}>
              <boxGeometry args={[1.6, 0.1, 0.3]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          5. SHARED RESIDENTIAL QUADRANGLE & RECREATION LAWN
          Strictly non-coplanar layers: Turf [0.01..0.09], Paths [0.09..0.12]
      ══════════════════════════════════════════════════════════════ */}
      <group position={[0, 0.9, 1]}>
        {/* Central Lawn Quad (top = 0.09) */}
        <mesh position={[0, 0.05, 0]} material={campusLawnMaterial} receiveShadow>
          <boxGeometry args={[12.8, 0.08, 12.8]} />
        </mesh>
        {/* Sandstone Pedestrian Paths Crossing the Quad (proud above lawn: Y [0.09..0.12]) */}
        <mesh position={[0, 0.105, 0]} material={sandstoneMaterial} receiveShadow>
          <boxGeometry args={[2.0, 0.03, 12.8]} />
        </mesh>
        <mesh position={[0, 0.105, 0]} material={sandstoneMaterial} receiveShadow>
          <boxGeometry args={[12.8, 0.03, 2.0]} />
        </mesh>

        {/* Ping-Pong / Outdoor Game Tables */}
        <group position={[-3.6, 0.1, 3.2]}>
          <mesh position={[0, 0.5, 0]} material={sageGreenMaterial}>
            <boxGeometry args={[2.2, 0.1, 1.3]} />
          </mesh>
          <mesh position={[0, 0.65, 0]} material={whiteGlowMaterial}>
            <boxGeometry args={[0.04, 0.2, 1.3]} />
          </mesh>
          {[-0.85, 0.85].map((lx) => (
            <mesh key={`pp-leg-${lx}`} position={[lx, 0.25, 0]} material={brushedAlloyMaterial}>
              <boxGeometry args={[0.08, 0.5, 0.9]} />
            </mesh>
          ))}
        </group>

        {/* Tree Grove & Horizontal Solid Study Benches (Clear of all walls) */}
        {[
          [4.0, 4.0],
          [-4.0, -4.0],
        ].map(([tx, tz], idx) => (
          <group key={`res-tree-${idx}`} position={[tx, 0.09, tz]}>
            <mesh position={[0, 1.5, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
              <cylinderGeometry args={[0.14, 0.24, 2.6, 8]} />
            </mesh>
            <mesh position={[0, 3.3, 0]} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
              <sphereGeometry args={[1.25, 16, 14]} />
            </mesh>
            <mesh
              position={[0, 0.28, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[1, 1, 0.26]}
              material={campusWoodBenchMaterial}
            >
              <torusGeometry args={[1.65, 0.22, 8, 20]} />
            </mesh>
          </group>
        ))}

        {/* Golden Marigold Flower Borders */}
        <mesh position={[0, 0.16, -5.6]} material={floweringGoldMaterial}>
          <boxGeometry args={[10, 0.15, 1.0]} />
        </mesh>
        <mesh position={[0, 0.16, 5.6]} material={floweringGoldMaterial}>
          <boxGeometry args={[10, 0.15, 1.0]} />
        </mesh>
      </group>
      </StaticMergeGroup>
    </group>
  );
}

export default StudentResidentialVillage;
