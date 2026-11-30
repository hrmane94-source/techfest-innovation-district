import { useMemo } from 'react';
import {
  creamStoneMaterial,
  tealAccentMaterial,
  blondeWoodMaterial,
  floweringLavenderMaterial,
  floweringMagentaMaterial,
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

export interface KnowledgeDistrictProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * KnowledgeDistrict — District E: Knowledge & Startup Incubation District
 *
 * Architecture:
 * 1. Startup Incubation Centre & Venture Studio (3-story glass incubator with cantilevered conference cube)
 * 2. Techfest Innovation & Entrepreneurship Hub (Hardware maker lab & 3D prototyping hall)
 * 3. Open Collaborative Learning Pavilion with timber study pods and solar pergolas
 * 4. Landscaped reflection courtyard with reading terraces connecting toward the Central Library
 */
export function KnowledgeDistrict({
  position = [-60, 0, 27],
  rotation = 0,
}: KnowledgeDistrictProps) {
  const { selectedDistrict, selectDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const castGeneralShadow = settings.shadowCasting !== 'none';
  const isSelected = selectedDistrict === 'knowledge';

  // Louver sunshades for Incubation Centre
  const verticalLouvers = useMemo(
    () => [-6.0, -4.5, -3.0, -1.5, 0, 1.5, 3.0, 4.5, 6.0],
    []
  );

  return (
    <group
      name="district-e-knowledge"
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
        selectDistrict('knowledge');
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
              color="#00E5FF"
              transparent
              opacity={isSelected ? 0.5 : 0.25}
            />
          </mesh>
        </group>
      )}

      <StaticMergeGroup rebuildKey={`${settings.shadowCasting}-${settings.shadows}`}>

      {/* ══════════════════════════════════════════════════════════════
          1. STARTUP INCUBATION CENTRE & VENTURE STUDIO
          Location: [-10, 0.9, -9]
          Cream stone body, teal louvers, cantilevered glazed pitch cube
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-10, 0.9, -9]}>
        {/* Foundation Plinth */}
        <mesh position={[0, 0.35, 0]} material={creamStoneMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[14, 0.7, 14]} />
        </mesh>

        {/* Main 3-Story Glass Incubator Body in Cream Stone */}
        <mesh position={[0, 7.5, 0]} material={creamStoneMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[12.8, 13.5, 12.8]} />
        </mesh>
        <mesh position={[0, 7.5, 6.45]} material={clearGlassMaterial}>
          <boxGeometry args={[11.8, 11.5, 0.15]} />
        </mesh>

        {/* Dramatic Cantilevered Glazed Pitch Cube with Teal Accent Bands */}
        <group position={[2.2, 10.5, 7.9]}>
          <mesh material={clearGlassMaterial} castShadow={shouldCastShadow}>
            <boxGeometry args={[6.2, 4.2, 4.2]} />
          </mesh>
          <mesh material={tealAccentMaterial}>
            <boxGeometry args={[6.5, 0.28, 4.5]} />
          </mesh>
          <mesh position={[0, 2.1, 0]} material={tealAccentMaterial}>
            <boxGeometry args={[6.5, 0.28, 4.5]} />
          </mesh>
          {/* Pitch Cube Warm Glowing Collaboration Core */}
          <mesh position={[0, 0, 0]} material={warmGlowMaterial}>
            <boxGeometry args={[4.5, 2.8, 2.5]} />
          </mesh>
        </group>

        {/* Vertical Solar Shading Louvers on South Facade in Striking Teal */}
        {verticalLouvers.map((lvX, idx) => (
          <mesh
            key={`incubator-louver-${idx}`}
            position={[lvX * 0.85, 7.5, 6.7]}
            material={tealAccentMaterial}
          >
            <boxGeometry args={[0.1, 11, 0.45]} />
          </mesh>
        ))}

        {/* Rooftop Observation Pergola in Blonde Wood with Teal Trim */}
        <mesh position={[0, 14.5, 0]} material={tealAccentMaterial}>
          <boxGeometry args={[13.2, 0.4, 13.2]} />
        </mesh>
        <mesh position={[0, 14.8, 0]} material={blondeWoodMaterial}>
          <boxGeometry args={[12.8, 0.2, 12.8]} />
        </mesh>
        <mesh position={[0, 15.2, -2]} rotation={[-0.1, 0, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[9, 0.1, 7]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          2. TECHFEST INNOVATION & ENTREPRENEURSHIP HUB (Maker Lab)
          Location: [-9, 0.9, 11]
          Cream stone massing, teal portal frame and diagrid
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-9, 0.9, 11]}>
        {/* Foundation Plinth */}
        <mesh position={[0, 0.35, 0]} material={creamStoneMaterial} receiveShadow={settings.shadows}>
          <boxGeometry args={[15, 0.7, 12]} />
        </mesh>

        {/* Prototyping Hall (2 Stories, High-Bay) in Cream Stone */}
        <mesh position={[0, 6, 0]} material={creamStoneMaterial} receiveShadow={settings.shadows} castShadow={castGeneralShadow}>
          <boxGeometry args={[14, 10.5, 11]} />
        </mesh>

        {/* Clerestory Industrial Glass Ribbon */}
        <mesh position={[0, 9.2, 5.55]} material={clearGlassMaterial}>
          <boxGeometry args={[12.8, 2.2, 0.15]} />
        </mesh>
        <mesh position={[0, 9.2, -5.55]} material={clearGlassMaterial}>
          <boxGeometry args={[12.8, 2.2, 0.15]} />
        </mesh>

        {/* Maker Lab Roll-Up Logistics Shutter with Teal Portal Frame */}
        <mesh position={[4.0, 2.2, 5.55]} material={darkTitaniumMaterial}>
          <boxGeometry args={[3.8, 3.6, 0.2]} />
        </mesh>
        <mesh position={[4.0, 4.2, 5.65]} material={tealAccentMaterial}>
          <boxGeometry args={[4.2, 0.3, 0.15]} />
        </mesh>
        <mesh position={[1.9, 2.2, 5.65]} material={tealAccentMaterial}>
          <boxGeometry args={[0.3, 3.7, 0.15]} />
        </mesh>
        <mesh position={[6.1, 2.2, 5.65]} material={tealAccentMaterial}>
          <boxGeometry args={[0.3, 3.7, 0.15]} />
        </mesh>

        {/* Exposed Diagonal Structural Diagrid on West Facade in Teal */}
        <mesh position={[-7.1, 6, 0]} rotation={[0, 0, 0.45]} material={tealAccentMaterial}>
          <boxGeometry args={[0.35, 11, 0.35]} />
        </mesh>
        <mesh position={[-7.1, 6, 0]} rotation={[0, 0, -0.45]} material={tealAccentMaterial}>
          <boxGeometry args={[0.35, 11, 0.35]} />
        </mesh>

        {/* Innovation Hub Signage */}
        <mesh position={[-2.2, 8.5, 5.65]} material={whiteGlowMaterial}>
          <boxGeometry args={[6.0, 0.6, 0.05]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. OPEN COLLABORATIVE LEARNING PAVILION
          Location: [9, 0.9, 2] (Flush on podium, wood deck proud above curb)
          Blonde wood decking, teal columns, blonde wood study pods
      ══════════════════════════════════════════════════════════════ */}
      <group position={[9, 0.9, 2]}>
        {/* Travertine Trim Curb (strictly lower: Y [0.00..0.06]) */}
        <mesh position={[0, 0.03, 0]} material={warmPlazaPavingMaterial}>
          <boxGeometry args={[10.6, 0.06, 12.6]} />
        </mesh>
        {/* Blonde Wood Study Deck (proud above curb: Y [0.02..0.14]) */}
        <mesh position={[0, 0.08, 0]} material={blondeWoodMaterial} receiveShadow>
          <boxGeometry args={[10, 0.12, 12]} />
        </mesh>

        {/* Shaded Timber Pergola Canopy */}
        <mesh position={[0, 4.2, 0]} material={blondeWoodMaterial}>
          <boxGeometry args={[9.4, 0.25, 11.4]} />
        </mesh>
        <mesh position={[0, 4.35, 0]} material={clearGlassMaterial}>
          <boxGeometry args={[9.0, 0.08, 11.0]} />
        </mesh>

        {/* Slender Teal Pergola Support Columns */}
        {[
          [-4.2, -5.0],
          [-4.2, 5.0],
          [4.2, -5.0],
          [4.2, 5.0],
        ].map(([cx, cz], cIdx) => (
          <mesh
            key={`pergola-col-${cIdx}`}
            position={[cx, 2.1, cz]}
            material={tealAccentMaterial}
            castShadow={shouldCastShadow}
          >
            <cylinderGeometry args={[0.12, 0.14, 4.2, 10]} />
          </mesh>
        ))}

        {/* Collaborative Blonde Wood Study Pods */}
        {[-2.4, 2.4].map((px, pIdx) => (
          <group key={`study-pod-${pIdx}`} position={[px, 0.14, 0]}>
            {/* Table */}
            <mesh position={[0, 0.65, 0]} material={blondeWoodMaterial}>
              <boxGeometry args={[2.0, 0.08, 1.2]} />
            </mesh>
            {/* Benches */}
            <mesh position={[0, 0.35, -1.1]} material={blondeWoodMaterial}>
              <boxGeometry args={[2.0, 0.06, 0.4]} />
            </mesh>
            <mesh position={[0, 0.35, 1.1]} material={blondeWoodMaterial}>
              <boxGeometry args={[2.0, 0.06, 0.4]} />
            </mesh>
            {/* Soft Warm Task Light Under Pergola */}
            <mesh position={[0, 3.8, 0]} material={warmGlowMaterial}>
              <boxGeometry args={[1.6, 0.05, 0.3]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. LANDSCAPED REFLECTION LAWN & STUDY ARBOR
          Location: [8, 0.9, -11] (Flush on podium, turf proud above curb)
          Campus turf, magenta azaleas & blonde wood loungers
      ══════════════════════════════════════════════════════════════ */}
      <group position={[8, 0.9, -11]}>
        {/* Travertine Curb (strictly lower: Y [0.00..0.05]) */}
        <mesh position={[0, 0.025, 0]} material={warmPlazaPavingMaterial}>
          <boxGeometry args={[10.4, 0.05, 7.4]} />
        </mesh>
        {/* Turf Lawn (proud above curb: Y [0.01..0.11]) */}
        <mesh position={[0, 0.06, 0]} material={campusTurfMaterial} receiveShadow>
          <boxGeometry args={[10, 0.1, 7]} />
        </mesh>

        {/* Vibrant Magenta Azalea Flower Border */}
        <mesh position={[0, 0.2, 3.1]} material={floweringMagentaMaterial}>
          <boxGeometry args={[9.4, 0.22, 0.65]} />
        </mesh>
        <mesh position={[0, 0.2, -3.1]} material={floweringLavenderMaterial}>
          <boxGeometry args={[9.4, 0.22, 0.65]} />
        </mesh>

        {/* Blonde Wood Reading Loungers */}
        {[-3, 0, 3].map((lx, lIdx) => (
          <mesh
            key={`reading-lounger-${lIdx}`}
            position={[lx, 0.2, 0]}
            rotation={[-0.15, 0, 0]}
            material={blondeWoodMaterial}
            castShadow={shouldCastShadow}
          >
            <boxGeometry args={[1.5, 0.2, 2.0]} />
          </mesh>
        ))}
      </group>
      </StaticMergeGroup>
    </group>
  );
}

export default KnowledgeDistrict;
