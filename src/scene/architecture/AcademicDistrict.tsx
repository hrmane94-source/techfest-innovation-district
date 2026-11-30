import { useMemo } from 'react';
import {
  glassCurtainMaterial,
  clearGlassMaterial,
  clearLobbyGlassMaterial,
  warmGlowMaterial,
  whiteGlowMaterial,
  solarPanelMaterial,
  campusLawnMaterial,
  campusWoodBenchMaterial,
  sandstoneMaterial,
  warmIvoryMaterial,
  terracottaMaterial,
  terracottaAccentMaterial,
  warmPlazaPavingMaterial,
  floweringLavenderMaterial,
  floweringGoldMaterial,
  treeBarkMaterial,
  naturalFoliagePrimaryMaterial,
} from '../materials';
import {
  InstancedBoxes,
  InstancedCylinders,
  type BoxInstanceItem,
  type CylinderInstanceItem,
} from '../utils/InstancedPrimitives';
import { useDistrict, useGraphicsQuality } from '../../context';
import { StaticMergeGroup } from '../utils/StaticMergeGroup';

export interface AcademicDistrictProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * AcademicDistrict — District B: Academic District & Grand Auditorium
 *
 * Architecture:
 * 1. Grand Academic Auditorium (1200 capacity) with sweeping acoustic envelope and glazed portico
 * 2. Main Lecture Hall Complex (stepped tiered lecture theatres with louvered sunshades)
 * 3. Faculty Departmental Blocks A & B with connecting high-level skybridge
 * 4. Seminar & Tutorial Pavilions with colonnaded courtyards
 * 5. Manicured central academic quadrangle with student seating benches
 */
export function AcademicDistrict({
  position = [28, 0, -55],
  rotation = 0,
}: AcademicDistrictProps) {
  const { selectedDistrict, selectDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const castGeneralShadow = settings.shadowCasting !== 'none';
  const isSelected = selectedDistrict === 'academic';

  const auditoriumButtresses = useMemo<BoxInstanceItem[]>(() => {
    const list: BoxInstanceItem[] = [];
    [-9.2, 9.2].forEach((bx) => {
      [-6, -2, 2, 6].forEach((bz) => {
        list.push({ pos: [bx, 7.5, bz - 2], size: [0.7, 13.0, 1.2] });
      });
    });
    return list;
  }, []);

  const foyerMullions = useMemo<BoxInstanceItem[]>(
    () => [-6, -3, 0, 3, 6].map((mx) => ({ pos: [mx, 4.5, 9.92], size: [0.12, 7.5, 0.1] })),
    []
  );

  const porticoColItems = useMemo<CylinderInstanceItem[]>(
    () => [-6.5, -3.9, -1.3, 1.3, 3.9, 6.5].map((colX) => ({ pos: [colX, 4.2, 11.5], radius: 0.27, height: 7.8 })),
    []
  );

  const lectureLouvers = useMemo<BoxInstanceItem[]>(() => {
    const list: BoxInstanceItem[] = [];
    [3.5, 6.8, 10.2].forEach((yLvl) => {
      [-5.5, -4.0, -2.5, -1.0, 0.5, 2.0, 3.5, 5.0].forEach((lvX) => {
        list.push({ pos: [lvX, yLvl, 8.5], size: [0.10, 1.6, 0.40] });
      });
    });
    return list;
  }, []);

  const engLouvers = useMemo<BoxInstanceItem[]>(
    () => [-13, -9.5, -6, -2.5, 1, 4.5, 8, 11.5].map((lx) => ({ pos: [lx, 7.5, 6.2], size: [0.25, 13.5, 0.9] })),
    []
  );

  return (
    <group
      name="district-b-academic"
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
        selectDistrict('academic');
      }}
    >
      {/* ── SELECTION HOLOGRAPHIC RING ── */}
      {isSelected && (
        <group position={[0, 0.98, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[26.5, 27.5, 48]} />
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={isSelected ? 0.85 : 0.4}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[27.8, 28.2, 48]} />
            <meshBasicMaterial
              color="#39DDF4"
              transparent
              opacity={isSelected ? 0.5 : 0.25}
            />
          </mesh>
        </group>
      )}

      <StaticMergeGroup rebuildKey={`${settings.shadowCasting}-${settings.shadows}`}>

      {/* ══════════════════════════════════════════════════════════════
          1. GRAND ACADEMIC AUDITORIUM & SYMPHONIC HALL (1200 Capacity)
          Location: [6, 0.9, -4] (fits strictly inside academic-platform & Mid Ring)
          Identity: Sandstone shell, terracotta acoustic baffles, warm ivory colonnade
      ══════════════════════════════════════════════════════════════ */}
      <group position={[6, 0.9, -4]}>
        {/* Foundation Plinth (Honed Sandstone with Expressed Reveal below top) */}
        <mesh position={[0, 0.35, 0]} material={sandstoneMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[22, 0.7, 25]} />
        </mesh>
        <mesh position={[0, 0.66, 0]} material={warmIvoryMaterial}>
          <boxGeometry args={[22.3, 0.08, 25.3]} />
        </mesh>

        {/* Sculptural Main Auditorium Body (Warm Sandstone Acoustic Envelope with Shadow Reveals) */}
        <mesh position={[0, 7.5, -2]} material={sandstoneMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[18, 13.5, 18]} />
        </mesh>
        {/* Horizontal Shadow Reveal Band dividing auditorium levels */}
        <mesh position={[0, 7.0, -2]} material={terracottaAccentMaterial}>
          <boxGeometry args={[18.25, 0.15, 18.25]} />
        </mesh>

        {/* Instanced Lateral Structural Acoustic Buttress Pylons */}
        <InstancedBoxes items={auditoriumButtresses} material={sandstoneMaterial} castShadow={shouldCastShadow} />

        {/* Sloped Roof Envelope with Muted Terracotta Acoustic Baffles */}
        <mesh position={[0, 14.8, -2]} rotation={[-0.08, 0, 0]} material={terracottaMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[18.6, 1.2, 18.8]} />
        </mesh>
        <mesh position={[0, 15.5, -2]} material={terracottaAccentMaterial}>
          <boxGeometry args={[18.2, 0.1, 0.3]} />
        </mesh>

        {/* Flytower / Stage Loft Volume (Terracotta & Sandstone Rear) */}
        <mesh position={[0, 9.5, -9.5]} material={terracottaMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[12, 17.5, 6.5]} />
        </mesh>
        <mesh position={[0, 18.3, -9.5]} material={warmIvoryMaterial}>
          <boxGeometry args={[12.3, 0.3, 6.8]} />
        </mesh>
        {/* Flytower Rooftop HVAC & Acoustic Louver Screening */}
        <mesh position={[0, 19.2, -9.5]} material={terracottaAccentMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[8.5, 1.5, 4.5]} />
        </mesh>

        {/* Grand Glazed Entrance Portico & Foyer (Front facing south) */}
        <mesh position={[0, 4.5, 8]} material={clearLobbyGlassMaterial}>
          <boxGeometry args={[16, 7.6, 3.8]} />
        </mesh>
        {/* Instanced Foyer Vertical Mullion Frames */}
        <InstancedBoxes items={foyerMullions} material={warmIvoryMaterial} />

        {/* Interior Tiered Amphitheater Seating Profile (Visible through glazed foyer) */}
        <group position={[0, 3.2, 6.5]}>
          {[0, 1, 2, 3].map((tier) => (
            <mesh key={`interior-tier-${tier}`} position={[0, tier * 0.45, -tier * 0.9]} material={terracottaMaterial}>
              <boxGeometry args={[11, 0.35, 1.2]} />
            </mesh>
          ))}
        </group>
        {/* Interior Warm Foyer Lighting Core */}
        <mesh position={[0, 4.0, 7.8]} material={warmGlowMaterial}>
          <boxGeometry args={[12, 5.0, 0.1]} />
        </mesh>

        {/* Monumental Cantilever Entrance Canopy (Terracotta with Warm Ivory Soffit) */}
        <mesh position={[0, 8.4, 9.2]} material={terracottaMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[17.5, 0.6, 6.5]} />
        </mesh>
        <mesh position={[0, 8.1, 9.2]} material={warmIvoryMaterial}>
          <boxGeometry args={[17.2, 0.08, 6.2]} />
        </mesh>

        {/* Instanced Fluted Portico Columns (Warm Ivory) */}
        <InstancedCylinders items={porticoColItems} material={warmIvoryMaterial} segments={12} castShadow={shouldCastShadow} />

        {/* Grand Entrance Steps (Warm Travertine Stone) */}
        <mesh position={[0, 0.35, 12.8]} material={warmPlazaPavingMaterial} receiveShadow>
          <boxGeometry args={[16, 0.45, 2.5]} />
        </mesh>
        <mesh position={[0, 0.15, 14.3]} material={sandstoneMaterial} receiveShadow>
          <boxGeometry args={[18, 0.25, 1.8]} />
        </mesh>

        {/* Accessible Pedestrian Entrance Ramp with Sandstone Balustrade */}
        <group position={[-9.8, 0, 13.2]}>
          <mesh position={[0, 0.25, 0]} rotation={[0.08, 0, 0]} material={warmPlazaPavingMaterial} receiveShadow>
            <boxGeometry args={[2.0, 0.25, 5.2]} />
          </mesh>
          <mesh position={[-1.05, 0.65, 0]} rotation={[0.08, 0, 0]} material={sandstoneMaterial}>
            <boxGeometry args={[0.15, 0.65, 5.2]} />
          </mesh>
        </group>

        {/* Auditorium Signage Banner (Terracotta & Ivory) */}
        <mesh position={[0, 8.9, 12.4]} material={terracottaMaterial}>
          <boxGeometry args={[9.5, 0.8, 0.2]} />
        </mesh>
        <mesh position={[0, 8.9, 12.52]} material={whiteGlowMaterial}>
          <boxGeometry args={[8.8, 0.4, 0.05]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          2. MAIN ENGINEERING LECTURE COMPLEX (Tiered Lecture Halls)
          Location: [-14, 0.9, 5]
          Identity: Warm Ivory body, Terracotta Brise-Soleil Sunshades
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-14, 0.9, 5]}>
        {/* Base Podium (Sandstone) */}
        <mesh position={[0, 0.35, 0]} material={sandstoneMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[16, 0.7, 18]} />
        </mesh>

        {/* Primary Lecture Block (3 Stories - Warm Ivory) */}
        <mesh position={[0, 6.5, 0]} material={warmIvoryMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[14.5, 11.5, 16.5]} />
        </mesh>

        {/* Expressed Horizontal Floor Slabs with Shadow Reveals on all 3 levels */}
        {[4.3, 7.6, 11.0].map((sY, sIdx) => (
          <mesh key={`slab-reveal-${sIdx}`} position={[0, sY, 0]} material={terracottaMaterial}>
            <boxGeometry args={[14.9, 0.22, 16.9]} />
          </mesh>
        ))}

        {/* Tiered Glazed Ribbon Windows + Instanced Terracotta Louver Sunshades */}
        {[3.5, 6.8, 10.2].map((yLvl, idx) => (
          <group key={`lecture-ribbon-${idx}`} position={[0, yLvl, 0]}>
            <mesh position={[0, 0, 8.3]} material={glassCurtainMaterial}>
              <boxGeometry args={[13.5, 1.5, 0.15]} />
            </mesh>
            <mesh position={[0, 0, -8.3]} material={glassCurtainMaterial}>
              <boxGeometry args={[13.5, 1.5, 0.15]} />
            </mesh>
          </group>
        ))}
        <InstancedBoxes items={lectureLouvers} material={terracottaAccentMaterial} />

        {/* Ground Floor Entrance Colonnade & Vestibule */}
        <group position={[0, 1.8, 8.6]}>
          <mesh position={[0, 1.8, 0]} material={terracottaMaterial} castShadow={shouldCastShadow}>
            <boxGeometry args={[6.5, 0.25, 1.8]} />
          </mesh>
          {[-2.8, 2.8].map((cx, idx) => (
            <mesh key={`lecture-col-${idx}`} position={[cx, 0.9, 0.6]} material={warmIvoryMaterial}>
              <cylinderGeometry args={[0.14, 0.16, 1.8, 8]} />
            </mesh>
          ))}
          {/* Bicycle Shelter Parking Rack */}
          <group position={[-5.5, -1.2, 0]}>
            <mesh position={[0, 1.2, 0]} material={sandstoneMaterial}>
              <boxGeometry args={[3.2, 0.1, 1.4]} />
            </mesh>
            {[-1.2, -0.4, 0.4, 1.2].map((rx, rIdx) => (
              <mesh key={`bike-rack-${rIdx}`} position={[rx, 0.35, 0]} material={terracottaAccentMaterial}>
                <cylinderGeometry args={[0.03, 0.03, 0.7, 6]} />
              </mesh>
            ))}
          </group>
        </group>

        {/* Central Skylight Atrium Spire */}
        <mesh position={[0, 12.6, 0]} material={clearGlassMaterial}>
          <boxGeometry args={[6.5, 1.2, 14.5]} />
        </mesh>
        <mesh position={[0, 13.3, 0]} material={terracottaMaterial}>
          <boxGeometry args={[6.8, 0.2, 14.8]} />
        </mesh>

        {/* Rooftop Solar Pergola */}
        <mesh position={[4.2, 12.8, 4]} rotation={[-0.1, 0, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[4.2, 0.1, 6]} />
        </mesh>
        {/* Rooftop Mechanical Penthouse Screen */}
        <mesh position={[-4.2, 13.0, -3]} material={sandstoneMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[4.5, 1.4, 5.5]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. FACULTY DEPARTMENTAL BLOCKS A & B (Twin Academic Wings)
          Location: [18, 0.9, 12]
          Identity: Warm Ivory facades, Terracotta framing, connecting Skybridge
      ══════════════════════════════════════════════════════════════ */}
      <group position={[18, 0.9, 12]}>
        {/* Department Block A (East Wing) */}
        <group position={[6, 8.5, 0]}>
          <mesh material={warmIvoryMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
            <boxGeometry args={[8.5, 16, 12]} />
          </mesh>
          <mesh position={[0, 0, 6.05]} material={glassCurtainMaterial}>
            <boxGeometry args={[7.2, 14, 0.15]} />
          </mesh>
          {[-4.1, 4.1].map((px, pIdx) => (
            <mesh key={`pilaster-a-${pIdx}`} position={[px, 0, 6.08]} material={sandstoneMaterial}>
              <boxGeometry args={[0.4, 16, 0.25]} />
            </mesh>
          ))}
          <mesh position={[0, 8.2, 0]} material={terracottaMaterial}>
            <boxGeometry args={[8.8, 0.4, 12.4]} />
          </mesh>
        </group>

        {/* Department Block B (West Wing) */}
        <group position={[-6, 8.5, 0]}>
          <mesh material={warmIvoryMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
            <boxGeometry args={[8.5, 16, 12]} />
          </mesh>
          <mesh position={[0, 0, 6.05]} material={glassCurtainMaterial}>
            <boxGeometry args={[7.2, 14, 0.15]} />
          </mesh>
          {[-4.1, 4.1].map((px, pIdx) => (
            <mesh key={`pilaster-b-${pIdx}`} position={[px, 0, 6.08]} material={sandstoneMaterial}>
              <boxGeometry args={[0.4, 16, 0.25]} />
            </mesh>
          ))}
          <mesh position={[0, 8.2, 0]} material={terracottaMaterial}>
            <boxGeometry args={[8.8, 0.4, 12.4]} />
          </mesh>
        </group>

        {/* High-Level Glazed Academic Skybridge */}
        <group position={[0, 11.5, 0]}>
          <mesh material={terracottaMaterial} castShadow={shouldCastShadow}>
            <boxGeometry args={[5, 3.2, 3.2]} />
          </mesh>
          <mesh position={[0, 0, 1.62]} material={clearGlassMaterial}>
            <boxGeometry args={[4.8, 2.4, 0.1]} />
          </mesh>
          <mesh position={[0, 0, -1.62]} material={clearGlassMaterial}>
            <boxGeometry args={[4.8, 2.4, 0.1]} />
          </mesh>
          {/* Structural Diagonal Truss Cross-Braces */}
          <mesh rotation={[0, 0, 0.6]} material={terracottaAccentMaterial}>
            <boxGeometry args={[0.15, 3.8, 3.3]} />
          </mesh>
          <mesh rotation={[0, 0, -0.6]} material={terracottaAccentMaterial}>
            <boxGeometry args={[0.15, 3.8, 3.3]} />
          </mesh>
        </group>

        {/* Ground Floor Colonnaded Pass-Through (Sandstone) */}
        <mesh position={[0, 2.2, 0]} material={sandstoneMaterial}>
          <boxGeometry args={[4.8, 0.3, 10]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. CENTRAL ACADEMIC QUADRANGLE & STUDY COURTYARD
          Location: [1.5, 0.9, 10] (Flush on Academic Podium top 0.90)
          Identity: Warm sandstone pathways, green lawn, lavender borders
      ══════════════════════════════════════════════════════════════ */}
      <group position={[1.5, 0.9, 10]}>
        {/* Travertine Perimeter Curb (strictly lower: Y [0.00..0.06]) */}
        <mesh position={[0, 0.03, 0]} material={warmIvoryMaterial} receiveShadow>
          <boxGeometry args={[12.4, 0.06, 11.4]} />
        </mesh>
        {/* Quad Manicured Turf Lawn (proud above curb: Y [0.02..0.10]) */}
        <mesh position={[0, 0.06, 0]} material={campusLawnMaterial} receiveShadow>
          <boxGeometry args={[12, 0.08, 11]} />
        </mesh>

        {/* Crossway Pedestrian Walkways (Warm Travertine proud above turf: Y [0.09..0.13]) */}
        <mesh position={[0, 0.11, 0]} material={warmPlazaPavingMaterial}>
          <boxGeometry args={[2.2, 0.04, 11]} />
        </mesh>
        <mesh position={[0, 0.11, 0]} material={warmPlazaPavingMaterial}>
          <boxGeometry args={[12, 0.04, 2.2]} />
        </mesh>

        {/* Quad Flowering Lavender & Marigold Planters */}
        <mesh position={[-3.6, 0.16, -3.6]} material={floweringLavenderMaterial}>
          <boxGeometry args={[2.8, 0.14, 1.5]} />
        </mesh>
        <mesh position={[3.6, 0.16, -3.6]} material={floweringGoldMaterial}>
          <boxGeometry args={[2.8, 0.14, 1.5]} />
        </mesh>

        {/* Quad Teak Wood Benches */}
        {[-3.2, 3.2].map((bx, idx) => (
          <group key={`quad-bench-set-${idx}`} position={[bx, 0.24, 0]}>
            <mesh position={[0, 0, -2.5]} material={campusWoodBenchMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[2.0, 0.32, 0.55]} />
            </mesh>
            <mesh position={[0, 0, 2.5]} material={campusWoodBenchMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[2.0, 0.32, 0.55]} />
            </mesh>
          </group>
        ))}

        {/* Central Academic Monument Totem (Terracotta & Sandstone) */}
        <mesh position={[0, 1.8, 0]} material={terracottaMaterial} castShadow={shouldCastShadow}>
          <cylinderGeometry args={[0.22, 0.32, 3.4, 8]} />
        </mesh>
        <mesh position={[0, 3.6, 0]} material={sandstoneMaterial}>
          <octahedronGeometry args={[0.45, 0]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          5. DEPARTMENT OF APPLIED SCIENCES & ENGINEERING QUAD (Facility D)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[57, 0, -36]} name="applied-sciences-engineering-quad">
        {/* Main Grounded Foundation Podium (Y: 0.00 to 0.90) */}
        <mesh position={[0, 0.45, 0]} material={sandstoneMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[38, 0.9, 30]} />
        </mesh>
        <mesh position={[0, 0.84, 0]} material={warmIvoryMaterial}>
          <boxGeometry args={[38.4, 0.08, 30.4]} />
        </mesh>

        {/* Elevated Building Group at y = 0.90 */}
        <group position={[0, 0.9, 0]}>
          {/* Faculty Wing North (4 Stories) */}
          <group position={[0, 0, -6]}>
            <mesh position={[0, 7.5, 0]} material={warmIvoryMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
              <boxGeometry args={[32, 14.5, 12]} />
            </mesh>
            {/* Instanced Terracotta Brise-Soleil Vertical Louver Fins */}
            <InstancedBoxes items={engLouvers} material={terracottaMaterial} />
            {/* Continuous Window Bands */}
            <mesh position={[0, 7.5, 6.05]} material={clearGlassMaterial}>
              <boxGeometry args={[30, 12.8, 0.2]} />
            </mesh>
            {/* Rooftop Solar Pergola */}
            <mesh position={[0, 15.0, 0]} material={solarPanelMaterial}>
              <boxGeometry args={[30, 0.2, 10]} />
            </mesh>
          </group>

          {/* Undergraduate Seminar Hall Pavilion (South flank) */}
          <group position={[6, 0, 8]}>
            <mesh position={[0, 3.8, 0]} material={sandstoneMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
              <boxGeometry args={[18, 7.2, 10]} />
            </mesh>
            {/* Glazed Entrance Atrium */}
            <mesh position={[0, 3.5, 5.1]} material={clearLobbyGlassMaterial}>
              <boxGeometry args={[14, 6.2, 0.4]} />
            </mesh>
            {/* Terracotta Overhang Canopy */}
            <mesh position={[0, 7.6, 1]} material={terracottaMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[19, 0.5, 11]} />
            </mesh>
          </group>

          {/* Faculty Courtyard Trees & Horizontal Solid Benches */}
          <group position={[-10, 0, 8]}>
            <mesh position={[0, 0.08, 0]} material={campusLawnMaterial} receiveShadow>
              <cylinderGeometry args={[3.5, 3.8, 0.16, 16]} />
            </mesh>
            <mesh position={[0, 1.8, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
              <cylinderGeometry args={[0.14, 0.22, 3.2, 8]} />
            </mesh>
            <mesh position={[0, 4.0, 0]} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
              <sphereGeometry args={[1.6, 16, 14]} />
            </mesh>
            <mesh
              position={[0, 0.34, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[1, 1, 0.28]}
              material={campusWoodBenchMaterial}
            >
              <torusGeometry args={[2.15, 0.28, 8, 20]} />
            </mesh>
          </group>
        </group>
      </group>
      </StaticMergeGroup>
    </group>
  );
}

export default AcademicDistrict;
