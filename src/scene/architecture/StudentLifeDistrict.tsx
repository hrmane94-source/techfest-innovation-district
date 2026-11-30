import { useMemo } from 'react';
import {
  warmBeigeMaterial,
  naturalTimberMaterial,
  sageGreenMaterial,
  warmGlazingMaterial,
  floweringLavenderMaterial,
  floweringGoldMaterial,
  warmPlazaPavingMaterial,
  campusTurfMaterial,
  darkTitaniumMaterial,
  clearGlassMaterial,
  warmGlowMaterial,
  whiteGlowMaterial,
  solarPanelMaterial,
} from '../materials';
import { useDistrict, useGraphicsQuality } from '../../context';
import { StaticMergeGroup } from '../utils/StaticMergeGroup';

export interface StudentLifeDistrictProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * StudentLifeDistrict — District D: Student Life & Residential District
 *
 * Architecture:
 * 1. North & South Student Residential Towers (Hostels with modular balconies and sky-lounges)
 * 2. Campus Dining Commons & Food Court (2-story glazed pavilion with outdoor dining canopy)
 * 3. Techfest Student Activity Centre & Club Headquarters
 * 4. Recreation Courtyard with lawn lounge, ping-pong / game tables, and social benches
 */
export function StudentLifeDistrict({
  position = [58, 0, 28],
  rotation = 0,
}: StudentLifeDistrictProps) {
  const { selectedDistrict, selectDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const castGeneralShadow = settings.shadowCasting !== 'none';
  const isSelected = selectedDistrict === 'student-life';

  // Modular student balcony floors for Residential Towers
  const balconyFloors = useMemo(() => [4, 7.5, 11, 14.5, 18], []);

  // Outdoor dining tables
  const outdoorDiningTables = useMemo(
    () => [
      [-3.5, -2.5],
      [-3.5, 0.5],
      [-3.5, 3.5],
      [-0.5, -2.5],
      [-0.5, 0.5],
      [-0.5, 3.5],
    ],
    []
  );

  return (
    <group
      name="district-d-student-life"
      position={position}
      rotation={[0, rotation, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('student-life');
      }}
    >
      {/* ── SELECTION HOLOGRAPHIC RING ── */}
      {isSelected && (
        <group position={[0, 0.98, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[26.5, 27.5, 48]} />
            <meshBasicMaterial
              color="#F59E0B"
              transparent
              opacity={isSelected ? 0.85 : 0.4}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[27.8, 28.2, 48]} />
            <meshBasicMaterial
              color="#FFB370"
              transparent
              opacity={isSelected ? 0.5 : 0.25}
            />
          </mesh>
        </group>
      )}

      <StaticMergeGroup rebuildKey={`${settings.shadowCasting}-${settings.shadows}`}>

      {/* ══════════════════════════════════════════════════════════════
          1. STUDENT RESIDENTIAL TOWER A (NORTH DORM, 7 Stories)
          Location: [12, 0.9, -11]
          Warm beige body, sage green spandrels, natural timber balconies
      ══════════════════════════════════════════════════════════════ */}
      <group position={[12, 0.9, -11]}>
        {/* Foundation Plinth */}
        <mesh position={[0, 0.35, 0]} material={warmBeigeMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[12.5, 0.7, 14]} />
        </mesh>

        {/* Main Residential Massing with Modular Floor Slab Reveals */}
        <mesh position={[0, 11, 0]} material={warmBeigeMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[12.5, 20.5, 14.5]} />
        </mesh>
        {/* Expressed Horizontal Floor Slab Shadow Bands on Tower A */}
        {balconyFloors.map((bY, fIdx) => (
          <mesh key={`res-a-slab-${fIdx}`} position={[0, bY - 0.2, 0]} material={warmBeigeMaterial}>
            <boxGeometry args={[12.8, 0.18, 14.8]} />
          </mesh>
        ))}

        {/* East Facade Student Bedroom Windows (Modular Fenestration with Sage Green Sills) */}
        {balconyFloors.map((bY, wIdx) => (
          <group key={`east-window-row-${wIdx}`} position={[6.3, bY, 0]}>
            {[-4, -1.3, 1.3, 4].map((wz, zIdx) => (
              <group key={`win-pane-${zIdx}`} position={[0, 0, wz]}>
                <mesh material={warmGlazingMaterial}>
                  <boxGeometry args={[0.08, 1.3, 1.8]} />
                </mesh>
                <mesh position={[-0.04, -0.72, 0]} material={sageGreenMaterial}>
                  <boxGeometry args={[0.12, 0.14, 2.0]} />
                </mesh>
              </group>
            ))}
          </group>
        ))}

        {/* Ground Floor Student Reception & Vestibule Canopy */}
        <group position={[0, 1.8, 7.6]}>
          <mesh position={[0, 1.8, 0]} material={naturalTimberMaterial} castShadow={shouldCastShadow}>
            <boxGeometry args={[6.5, 0.25, 2.2]} />
          </mesh>
          {[-2.8, 2.8].map((cx, idx) => (
            <mesh key={`dorm-col-${idx}`} position={[cx, 0.9, 0.9]} material={naturalTimberMaterial}>
              <cylinderGeometry args={[0.1, 0.12, 1.8, 8]} />
            </mesh>
          ))}
          {/* Glass Draught-Lobby Doors */}
          <mesh position={[0, 0.9, -0.2]} material={clearGlassMaterial}>
            <boxGeometry args={[4.2, 1.8, 0.1]} />
          </mesh>
          <mesh position={[0, 0.9, -0.4]} material={warmGlowMaterial}>
            <boxGeometry args={[3.2, 1.5, 0.05]} />
          </mesh>
        </group>

        {/* Modular Recessed Balconies (West Facade) */}
        {balconyFloors.map((bY, idx) => (
          <group key={`res-a-balcony-${idx}`} position={[-6.3, bY, 0]}>
            {/* Balcony Timber Slab */}
            <mesh material={naturalTimberMaterial}>
              <boxGeometry args={[1.6, 0.28, 12]} />
            </mesh>
            {/* Sage Green Balcony Fascia Panel */}
            <mesh position={[-0.75, -0.15, 0]} material={sageGreenMaterial}>
              <boxGeometry args={[0.08, 0.35, 12]} />
            </mesh>
            {/* Glass Guard Railing */}
            <mesh position={[-0.7, 0.45, 0]} material={clearGlassMaterial}>
              <boxGeometry args={[0.08, 0.65, 11.8]} />
            </mesh>
            {/* Warm Glazed Student Room Window Interior */}
            <mesh position={[0.75, 0.8, 0]} material={warmGlazingMaterial}>
              <boxGeometry args={[0.1, 1.3, 11.2]} />
            </mesh>
          </group>
        ))}

        {/* Glazed Corner Stairwell & Elevator Shaft with Sage Green Framing */}
        <mesh position={[5.8, 11.5, 5.8]} material={warmGlazingMaterial}>
          <boxGeometry args={[3.2, 22.5, 3.2]} />
        </mesh>
        <mesh position={[5.8, 11.5, 5.8]} material={sageGreenMaterial}>
          <boxGeometry args={[3.3, 0.3, 3.3]} />
        </mesh>

        {/* Rooftop Natural Timber Pergola & Sky-Garden */}
        <mesh position={[0, 21.8, 0]} material={naturalTimberMaterial}>
          <boxGeometry args={[13, 0.4, 15]} />
        </mesh>
        {/* Timber Pergola Rafters */}
        {[-4, -2, 0, 2, 4].map((rx, rIdx) => (
          <mesh key={`pergola-rafter-a-${rIdx}`} position={[rx, 22.3, 0]} material={naturalTimberMaterial}>
            <boxGeometry args={[0.15, 0.4, 14.6]} />
          </mesh>
        ))}
        <mesh position={[0, 22.5, 0]} rotation={[-0.05, 0, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[9, 0.08, 10]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          2. STUDENT RESIDENTIAL TOWER B (SOUTH DORM, 5 Stories)
          Location: [13, 0.9, 11]
      ══════════════════════════════════════════════════════════════ */}
      <group position={[13, 0.9, 11]}>
        {/* Foundation Plinth */}
        <mesh position={[0, 0.35, 0]} material={warmBeigeMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[12, 0.7, 14]} />
        </mesh>

        {/* Main Residential Massing */}
        <mesh position={[0, 8.5, 0]} material={warmBeigeMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[10.5, 15.5, 12.5]} />
        </mesh>

        {/* Modular Balconies with Timber Slabs & Sage Green Bands */}
        {[4, 7.5, 11, 14].map((bY, idx) => (
          <group key={`res-b-balcony-${idx}`} position={[-5.3, bY, 0]}>
            <mesh material={naturalTimberMaterial}>
              <boxGeometry args={[1.4, 0.28, 10]} />
            </mesh>
            <mesh position={[-0.65, -0.15, 0]} material={sageGreenMaterial}>
              <boxGeometry args={[0.08, 0.35, 10]} />
            </mesh>
            <mesh position={[-0.6, 0.45, 0]} material={clearGlassMaterial}>
              <boxGeometry args={[0.08, 0.65, 9.8]} />
            </mesh>
            <mesh position={[0.65, 0.8, 0]} material={warmGlazingMaterial}>
              <boxGeometry args={[0.1, 1.3, 9.4]} />
            </mesh>
          </group>
        ))}

        {/* Rooftop Parapet & Timber Pergola */}
        <mesh position={[0, 16.5, 0]} material={sageGreenMaterial}>
          <boxGeometry args={[11, 0.5, 13]} />
        </mesh>
        <mesh position={[0, 16.9, 0]} material={naturalTimberMaterial}>
          <boxGeometry args={[10.6, 0.25, 12.6]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. CAMPUS DINING COMMONS & MULTI-CUISINE FOOD COURT
          Location: [-12, 0.9, -10] (Clear of Tower A & Courtyard)
          Warm Glazing, Sage Green roof trim, Natural Timber dining deck
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-12, 0.9, -10]}>
        {/* Dining Hall Foundation */}
        <mesh position={[0, 0.35, 0]} material={warmBeigeMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[14, 0.7, 12]} />
        </mesh>

        {/* Main Glazed Dining Pavilion (Double-Height Warm Glazing) */}
        <mesh position={[0, 4.8, 0]} material={warmGlazingMaterial}>
          <boxGeometry args={[13, 8.2, 10.5]} />
        </mesh>

        {/* Visible Interior Mezzanine Floor Slab & Dining Seating Through Glass */}
        <mesh position={[0, 4.5, 0]} material={warmBeigeMaterial}>
          <boxGeometry args={[11, 0.22, 9]} />
        </mesh>
        {/* Vertical Timber Curtain Wall Glulam Mullions */}
        {[-4.5, -1.5, 1.5, 4.5].map((mx, mIdx) => (
          <mesh key={`dining-mullion-${mIdx}`} position={[mx, 4.8, 5.3]} material={naturalTimberMaterial}>
            <boxGeometry args={[0.15, 8.2, 0.25]} />
          </mesh>
        ))}

        {/* Warm Luminous Dining Core */}
        <mesh position={[0, 4.2, 0]} material={warmGlowMaterial}>
          <boxGeometry args={[9, 6.5, 7]} />
        </mesh>

        {/* Structural Roof Slab with Sage Green Fascia */}
        <mesh position={[0, 9.2, 0]} material={sageGreenMaterial} castShadow={castGeneralShadow}>
          <boxGeometry args={[14.2, 0.8, 11.8]} />
        </mesh>
        <mesh position={[0, 9.7, 0]} material={naturalTimberMaterial}>
          <boxGeometry args={[13.8, 0.2, 11.4]} />
        </mesh>

        {/* Outdoor Covered Dining Terrace (East Side Flush & Clear of Tower A) */}
        <group position={[9.8, 0.4, 0]}>
          {/* Natural Timber Deck Platform */}
          <mesh material={naturalTimberMaterial} receiveShadow>
            <boxGeometry args={[5.5, 0.2, 11]} />
          </mesh>
          {/* Terrace Botanical Planter Edge with Shrubs */}
          <mesh position={[2.8, 0.25, 0]} material={sageGreenMaterial}>
            <boxGeometry args={[0.3, 0.4, 11]} />
          </mesh>

          {/* Timber Pergola Roof */}
          <mesh position={[0, 3.4, 0]} material={naturalTimberMaterial}>
            <boxGeometry args={[5.4, 0.15, 10.8]} />
          </mesh>
          {[-2.2, 2.2].map((cx, cIdx) => (
            <mesh
              key={`terrace-col-${cIdx}`}
              position={[cx, 1.7, 5.0]}
              material={naturalTimberMaterial}
            >
              <cylinderGeometry args={[0.1, 0.1, 3.4, 8]} />
            </mesh>
          ))}
          {[-2.2, 2.2].map((cx, cIdx) => (
            <mesh
              key={`terrace-col-back-${cIdx}`}
              position={[cx, 1.7, -5.0]}
              material={naturalTimberMaterial}
            >
              <cylinderGeometry args={[0.1, 0.1, 3.4, 8]} />
            </mesh>
          ))}

          {/* Outdoor Cafe Dining Tables */}
          {outdoorDiningTables.map(([tx, tz], tIdx) => (
            <group key={`cafe-table-${tIdx}`} position={[tx + 1.8, 0.2, tz]}>
              {/* Table Top (Natural Wood) */}
              <mesh position={[0, 0.65, 0]} material={naturalTimberMaterial}>
                <cylinderGeometry args={[0.55, 0.55, 0.05, 12]} />
              </mesh>
              <mesh position={[0, 0.32, 0]} material={darkTitaniumMaterial}>
                <cylinderGeometry args={[0.06, 0.08, 0.65, 6]} />
              </mesh>
              {/* 2 Timber Chairs */}
              <mesh position={[0, 0.35, 0.65]} material={naturalTimberMaterial}>
                <boxGeometry args={[0.4, 0.05, 0.4]} />
              </mesh>
              <mesh position={[0, 0.35, -0.65]} material={naturalTimberMaterial}>
                <boxGeometry args={[0.4, 0.05, 0.4]} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. TECHFEST STUDENT ACTIVITY CENTRE & CLUB HEADQUARTERS
          Location: [-11, 0.9, 12]
          Warm beige body, Sage green architectural fin, warm glazing
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-11, 0.9, 12]}>
        {/* Dynamic Angled Volume (3 Stories) in Warm Beige */}
        <mesh position={[0, 6.5, 0]} material={warmBeigeMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[12, 11.5, 11]} />
        </mesh>
        <mesh position={[0, 6.5, 5.55]} material={warmGlazingMaterial}>
          <boxGeometry args={[10.5, 9.5, 0.15]} />
        </mesh>

        {/* Angled Architectural Feature Fin in Sage Green */}
        <mesh position={[5.8, 6.5, 0]} rotation={[0, 0, -0.08]} material={sageGreenMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[0.5, 13, 11.5]} />
        </mesh>
        <mesh position={[5.9, 6.5, 0]} material={naturalTimberMaterial}>
          <boxGeometry args={[0.12, 12.8, 0.4]} />
        </mesh>

        {/* Digital Marquee / Event Screen Banner */}
        <mesh position={[0, 11.2, 5.7]} material={warmBeigeMaterial}>
          <boxGeometry args={[7.5, 1.2, 0.3]} />
        </mesh>
        <mesh position={[0, 11.2, 5.88]} material={whiteGlowMaterial}>
          <boxGeometry args={[7.0, 0.8, 0.05]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          5. STUDENT SOCIAL COURTYARD & RECREATION LAWN
          Location: [-1, 0.9, 1.5] (Flush on podium, zero building intersection)
          Campus turf, warm stone perimeter below turf, flower beds & seating
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-1, 0.9, 1.5]}>
        {/* Warm Travertine Border Curb (strictly lower: Y [0.00..0.06]) */}
        <mesh position={[0, 0.03, 0]} material={warmPlazaPavingMaterial}>
          <boxGeometry args={[10.6, 0.06, 9.6]} />
        </mesh>
        {/* Courtyard Green Turf (proud above curb: Y [0.02..0.10]) */}
        <mesh position={[0, 0.06, 0]} material={campusTurfMaterial} receiveShadow>
          <boxGeometry args={[10, 0.08, 9]} />
        </mesh>

        {/* Botanical Flower Borders (Lavender & Gold Marigold) */}
        <mesh position={[0, 0.18, 4.0]} material={floweringLavenderMaterial}>
          <boxGeometry args={[8.5, 0.2, 0.7]} />
        </mesh>
        <mesh position={[0, 0.18, -4.0]} material={floweringGoldMaterial}>
          <boxGeometry args={[8.5, 0.2, 0.7]} />
        </mesh>

        {/* Central Outdoor Ping-Pong / Table Tennis Table */}
        <group position={[0, 0.1, 0]}>
          <mesh position={[0, 0.72, 0]} material={sageGreenMaterial}>
            <boxGeometry args={[2.7, 0.08, 1.5]} />
          </mesh>
          <mesh position={[0, 0.85, 0]} material={whiteGlowMaterial}>
            <boxGeometry args={[0.04, 0.18, 1.6]} />
          </mesh>
          <mesh position={[-1.1, 0.35, 0]} material={naturalTimberMaterial}>
            <boxGeometry args={[0.1, 0.7, 1.3]} />
          </mesh>
          <mesh position={[1.1, 0.35, 0]} material={naturalTimberMaterial}>
            <boxGeometry args={[0.1, 0.7, 1.3]} />
          </mesh>
        </group>

        {/* Courtyard Social Timber Benches */}
        {[-3.4, 3.4].map((bx, idx) => (
          <group key={`social-bench-${idx}`} position={[bx, 0.25, 0]}>
            <mesh position={[0, 0, -2.2]} material={naturalTimberMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[2.0, 0.32, 0.55]} />
            </mesh>
            <mesh position={[0, 0, 2.2]} material={naturalTimberMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[2.0, 0.32, 0.55]} />
            </mesh>
          </group>
        ))}
      </group>
      </StaticMergeGroup>
    </group>
  );
}

export default StudentLifeDistrict;
