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
  position = [130, 0, 15],
  rotation = 0.1,
}: StudentResidentialVillageProps) {
  const { settings } = useGraphicsQuality();
  const { selectedDistrict, selectDistrict } = useDistrict();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const isSelected = selectedDistrict === 'residential-village';

  // Modular student balconies for 7-story Graduate College (Floors 2 to 6)
  const gradBalconies = useMemo(
    () => [3.8, 6.8, 9.8, 12.8, 15.8],
    []
  );

  // Outdoor picnic & dining tables
  const picnicTables = useMemo(
    () => [
      [10, -14],
      [14, -14],
      [10, -10],
      [14, -10],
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

      {/* ══════════════════════════════════════════════════════════════
          1. FOUNDATION PODIUM & RESIDENTIAL BED
      ══════════════════════════════════════════════════════════════ */}
      <mesh position={[0, 0.45, 0]} material={darkTitaniumMaterial} receiveShadow castShadow>
        <boxGeometry args={[56, 0.9, 48]} />
      </mesh>
      <mesh position={[0, 0.92, 0]} material={softSilverMaterial}>
        <boxGeometry args={[56.5, 0.08, 48.5]} />
      </mesh>

      {/* ══════════════════════════════════════════════════════════════
          2. EASTGATE GRADUATE COLLEGE (7-Story Stepped Living Block)
          Warm Beige PBR with Timber Accent Panels & Modular Balconies
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-14, 0.9, -12]}>
        {/* Main 7-Story Tower Body */}
        <mesh position={[0, 10.5, 0]} material={warmBeigeMaterial} castShadow receiveShadow>
          <boxGeometry args={[18, 21, 14]} />
        </mesh>

        {/* Stepped Upper Sky-Lounge (Floor 7) */}
        <mesh position={[2, 21.5, 0]} material={warmGlazingMaterial}>
          <boxGeometry args={[12, 3.2, 12]} />
        </mesh>
        <mesh position={[2, 23.2, 0]} material={naturalTimberMaterial} castShadow>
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
      {/* Garden Hall North */}
      <group position={[14, 0.9, 10]}>
        <mesh position={[0, 7, 0]} material={warmBeigeMaterial} castShadow receiveShadow>
          <boxGeometry args={[18, 14, 12]} />
        </mesh>
        {/* Sage Green Accent Panels */}
        <mesh position={[0, 7, 6.1]} material={sageGreenMaterial}>
          <boxGeometry args={[16, 12.5, 0.2]} />
        </mesh>
        {/* Large Window Openings */}
        {[-4, 4].map((wx, idx) => (
          <mesh key={`win-n-${idx}`} position={[wx, 7, 6.25]} material={warmGlazingMaterial}>
            <boxGeometry args={[4.5, 11, 0.2]} />
          </mesh>
        ))}
        {/* Rooftop Solar Pergola */}
        <mesh position={[0, 14.3, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[16, 0.2, 10]} />
        </mesh>
      </group>

      {/* Garden Hall South */}
      <group position={[-12, 0.9, 14]}>
        <mesh position={[0, 6, 0]} material={warmBeigeMaterial} castShadow receiveShadow>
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
      <group position={[14, 0.9, -12]}>
        {/* Glazed Dining Pavilion Body */}
        <mesh position={[0, 2.5, 0]} material={clearGlassMaterial}>
          <boxGeometry args={[14, 5.0, 10]} />
        </mesh>
        {/* Timber Roof Canopy with Overhang */}
        <mesh position={[0, 5.2, 0]} material={naturalTimberMaterial} castShadow>
          <boxGeometry args={[15.5, 0.45, 11.5]} />
        </mesh>
        {/* Interior Warm Cafe Glow */}
        <mesh position={[0, 2.2, 0]} material={warmGlowMaterial}>
          <boxGeometry args={[12, 0.2, 8]} />
        </mesh>
        {/* Outdoor Timber Dining Deck */}
        <mesh position={[0, 0.08, 0]} material={naturalTimberMaterial} receiveShadow>
          <boxGeometry args={[16, 0.15, 14]} />
        </mesh>
        {/* Picnic Tables */}
        {picnicTables.map(([tx, tz], idx) => (
          <group key={`picnic-${idx}`} position={[tx - 12, 0.2, tz + 12]}>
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
      ══════════════════════════════════════════════════════════════ */}
      <group position={[0, 0.9, 0]}>
        {/* Central Lawn Quad */}
        <mesh position={[0, 0.06, 0]} material={campusLawnMaterial} receiveShadow>
          <boxGeometry args={[20, 0.06, 18]} />
        </mesh>
        {/* Sandstone Pedestrian Paths Crossing the Quad */}
        <mesh position={[0, 0.08, 0]} material={sandstoneMaterial} receiveShadow>
          <boxGeometry args={[2.2, 0.02, 18]} />
        </mesh>
        <mesh position={[0, 0.08, 0]} material={sandstoneMaterial} receiveShadow>
          <boxGeometry args={[20, 0.02, 2.2]} />
        </mesh>

        {/* Ping-Pong / Outdoor Game Tables */}
        <group position={[-5, 0.1, 4]}>
          <mesh position={[0, 0.5, 0]} material={sageGreenMaterial}>
            <boxGeometry args={[2.4, 0.1, 1.4]} />
          </mesh>
          <mesh position={[0, 0.65, 0]} material={whiteGlowMaterial}>
            <boxGeometry args={[0.04, 0.2, 1.4]} />
          </mesh>
          {[-0.9, 0.9].map((lx) => (
            <mesh key={`pp-leg-${lx}`} position={[lx, 0.25, 0]} material={brushedAlloyMaterial}>
              <boxGeometry args={[0.08, 0.5, 1.0]} />
            </mesh>
          ))}
        </group>

        {/* Tree Grove & Study Benches */}
        {[
          [6, 5],
          [-6, -5],
        ].map(([tx, tz], idx) => (
          <group key={`res-tree-${idx}`} position={[tx, 0.1, tz]}>
            <mesh position={[0, 1.6, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
              <cylinderGeometry args={[0.14, 0.24, 2.8, 8]} />
            </mesh>
            <mesh position={[0, 3.4, 0]} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
              <sphereGeometry args={[1.4, 16, 14]} />
            </mesh>
            <mesh position={[0, 0.25, 0]} material={campusWoodBenchMaterial}>
              <ringGeometry args={[1.8, 2.4, 16]} />
            </mesh>
          </group>
        ))}

        {/* Golden Marigold Flower Borders */}
        <mesh position={[0, 0.15, -7.5]} material={floweringGoldMaterial}>
          <boxGeometry args={[14, 0.15, 1.2]} />
        </mesh>
        <mesh position={[0, 0.15, 7.5]} material={floweringGoldMaterial}>
          <boxGeometry args={[14, 0.15, 1.2]} />
        </mesh>
      </group>
    </group>
  );
}

export default StudentResidentialVillage;
