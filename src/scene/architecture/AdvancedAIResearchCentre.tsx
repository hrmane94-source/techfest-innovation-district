import { useMemo } from 'react';
import {
  coolWhiteMaterial,
  titaniumStructuralMaterial,
  darkTitaniumMaterial,
  satinTitaniumMaterial,
  brushedAlloyMaterial,
  clearLobbyGlassMaterial,
  deepBlueGlassMaterial,
  cyanGlowMaterial,
  warmGlowMaterial,
  softSilverMaterial,
  louverAlloyMaterial,
  solarPanelMaterial,
  warmPlazaPavingMaterial,
  sandstoneMaterial,
  azureWaterMaterial,
  campusLawnMaterial,
  naturalFoliagePrimaryMaterial,
  treeBarkMaterial,
  campusWoodBenchMaterial,
} from '../materials';
import { useGraphicsQuality, useDistrict } from '../../context';
import { StaticMergeGroup } from '../utils/StaticMergeGroup';

export interface AdvancedAIResearchCentreProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * AdvancedAIResearchCentre — Flagship Advanced AI & Quantum Computation Institute
 * Milestone 8 Master Plan: Facility C
 *
 * Architecture & Features:
 * 1. Contemporary 4-story Neural Systems Research Wing with external aerodynamic structural fins
 * 2. 3-story Quantum Algorithm Wing with recessed curtain glass and horizontal sun louvers
 * 3. Double-height glazed atrium skybridge connecting research wings
 * 4. Internal sunken landscaped courtyard with reflection pool and teak collaborative pods
 * 5. Optical fiber telemetry sentinels and rooftop cryogenic HVAC cooling arrays
 */
export function AdvancedAIResearchCentre({
  position = [-126, 0, -72],
  rotation = 0.15,
}: AdvancedAIResearchCentreProps) {
  const { settings } = useGraphicsQuality();
  const { selectedDistrict, selectDistrict } = useDistrict();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const castGeneralShadow = settings.shadowCasting !== 'none';
  const isSelected = selectedDistrict === 'ai-center';

  // External aerodynamic vertical structural fins (spaced every 2.8m across 28m)
  const verticalFins = useMemo(
    () => [-14, -11.2, -8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4, 11.2, 14],
    []
  );

  return (
    <group
      name="advanced-ai-research-centre"
      position={position}
      rotation={[0, rotation, 0]}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('ai-center');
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
            <ringGeometry args={[28.5, 29.8, 48]} />
            <meshBasicMaterial color="#246BFD" transparent opacity={0.85} />
          </mesh>
        </group>
      )}

      <StaticMergeGroup rebuildKey={`${settings.shadowCasting}-${settings.shadows}`}>

      {/* ══════════════════════════════════════════════════════════════
          1. FOUNDATION PODIUM & SUNKEN COURTYARD LEVEL
      ══════════════════════════════════════════════════════════════ */}
      {/* Raised Perimeter Foundation Plinth */}
      <mesh position={[0, 0.45, 0]} material={darkTitaniumMaterial} receiveShadow={settings.shadows}>
        <boxGeometry args={[52, 0.9, 44]} />
      </mesh>
      {/* Brushed Platinum Coping (Strictly below podium top at 0.88) */}
      <mesh position={[0, 0.84, 0]} material={softSilverMaterial}>
        <boxGeometry args={[52.5, 0.08, 44.5]} />
      </mesh>

      {/* ══════════════════════════════════════════════════════════════
          2. NEURAL SYSTEMS RESEARCH WING (North-Facing Wing)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[0, 0.9, -12]}>
        {/* Main 4-Story Structural Body (Cool White PBR) */}
        <mesh position={[0, 8, 0]} material={coolWhiteMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
          <boxGeometry args={[32, 15, 12]} />
        </mesh>

        {/* Deep Blue Curtain Glass Wall (Recessed 0.4m) */}
        <mesh position={[0, 7.8, 5.8]} material={deepBlueGlassMaterial}>
          <boxGeometry args={[29, 13.5, 0.6]} />
        </mesh>

        {/* Illuminated Floor Slabs & Interior Labs */}
        <mesh position={[0, 4.2, 2.5]} material={warmGlowMaterial}>
          <boxGeometry args={[28, 0.35, 6]} />
        </mesh>
        <mesh position={[0, 8.2, 2.5]} material={cyanGlowMaterial}>
          <boxGeometry args={[28, 0.35, 6]} />
        </mesh>
        <mesh position={[0, 12.2, 2.5]} material={warmGlowMaterial}>
          <boxGeometry args={[28, 0.35, 6]} />
        </mesh>

        {/* External Aerodynamic Structural Vertical Fins */}
        {verticalFins.map((fx, idx) => (
          <mesh
            key={`neural-fin-${idx}`}
            position={[fx, 8, 6.4]}
            material={satinTitaniumMaterial}
            castShadow={shouldCastShadow}
          >
            <boxGeometry args={[0.22, 14.8, 1.2]} />
          </mesh>
        ))}

        {/* Rooftop Cantilever Cornice with Cyan Light Ribbon */}
        <mesh position={[0, 15.8, 0]} material={titaniumStructuralMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[33.5, 0.8, 13.5]} />
        </mesh>
        <mesh position={[0, 16.0, 6.6]} material={cyanGlowMaterial}>
          <boxGeometry args={[32.5, 0.1, 0.1]} />
        </mesh>

        {/* Rooftop Telemetry Antenna Array & Cryogenic Chiller Pods */}
        <mesh position={[-8, 17.2, 0]} material={darkTitaniumMaterial}>
          <boxGeometry args={[6, 2.0, 5]} />
        </mesh>
        <mesh position={[10, 18.5, 0]} material={brushedAlloyMaterial}>
          <cylinderGeometry args={[0.1, 0.15, 4.5, 8]} />
        </mesh>
        <mesh position={[10, 20.8, 0]} material={cyanGlowMaterial}>
          <sphereGeometry args={[0.25, 8, 8]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. QUANTUM COMPUTATION WING (West-Facing Wing)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-14, 0.9, 10]}>
        {/* 3-Story Structural Body */}
        <mesh position={[0, 6.5, 0]} material={coolWhiteMaterial} castShadow={castGeneralShadow} receiveShadow={settings.shadows}>
          <boxGeometry args={[12, 12, 22]} />
        </mesh>
        {/* Recessed Glazing */}
        <mesh position={[5.8, 6.2, 0]} material={deepBlueGlassMaterial}>
          <boxGeometry args={[0.5, 10.8, 19]} />
        </mesh>
        {/* Horizontal Louver Sunshades */}
        {[-8, -4, 0, 4, 8].map((lz, idx) => (
          <mesh key={`quantum-louver-${idx}`} position={[6.3, 6.5, lz]} material={louverAlloyMaterial}>
            <boxGeometry args={[0.8, 10.5, 0.15]} />
          </mesh>
        ))}
        {/* Rooftop Solar Array */}
        <mesh position={[0, 12.8, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[11, 0.2, 21]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. GLAZED CONNECTING SKYBRIDGE ATRIUM (Level 2 & 3, Cleanly Bridges Wings)
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-12, 8.5, -3.5]} rotation={[0, 0, 0]}>
        <mesh material={clearLobbyGlassMaterial}>
          <boxGeometry args={[5.5, 5.2, 5.2]} />
        </mesh>
        <mesh position={[0, -2.7, 0]} material={titaniumStructuralMaterial}>
          <boxGeometry args={[5.8, 0.45, 5.6]} />
        </mesh>
        <mesh position={[0, 2.7, 0]} material={titaniumStructuralMaterial}>
          <boxGeometry args={[5.8, 0.45, 5.6]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={cyanGlowMaterial}>
          <boxGeometry args={[4.8, 0.1, 4.8]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          5. INTERNAL SUNKEN LANDSCAPED COURTYARD
      ══════════════════════════════════════════════════════════════ */}
      <group position={[6, 0.9, 10]}>
        {/* Courtyard Granite Paving */}
        <mesh position={[0, 0.05, 0]} material={warmPlazaPavingMaterial} receiveShadow>
          <boxGeometry args={[22, 0.05, 20]} />
        </mesh>

        {/* Central Reflecting Aquatic Basin with Inset Cyan Lighting */}
        <group position={[0, 0.2, 0]}>
          <mesh material={sandstoneMaterial} receiveShadow>
            <boxGeometry args={[10, 0.35, 8]} />
          </mesh>
          <mesh position={[0, 0.18, 0]} material={azureWaterMaterial}>
            <boxGeometry args={[8.8, 0.04, 6.8]} />
          </mesh>
          <mesh position={[0, 0.21, 0]} material={cyanGlowMaterial}>
            <boxGeometry args={[8.2, 0.01, 0.15]} />
          </mesh>
        </group>

        {/* Teak Wood Collaborative Pods & Study Benches */}
        {[-6, 6].map((bx, idx) => (
          <group key={`bench-${idx}`} position={[bx, 0.25, 0]}>
            <mesh material={campusWoodBenchMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[1.4, 0.45, 4.5]} />
            </mesh>
            <mesh position={[0, 0.5, 0]} material={brushedAlloyMaterial}>
              <boxGeometry args={[0.08, 0.6, 4.5]} />
            </mesh>
          </group>
        ))}

        {/* Landscaped Green Planters & Trees */}
        {[-8, 8].map((px, idx) => (
          <group key={`courtyard-tree-${idx}`} position={[px, 0.2, -6]}>
            <mesh material={campusLawnMaterial} receiveShadow>
              <cylinderGeometry args={[1.5, 1.8, 0.4, 12]} />
            </mesh>
            <mesh position={[0, 1.5, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
              <cylinderGeometry args={[0.12, 0.22, 2.5, 8]} />
            </mesh>
            <mesh position={[0, 3.2, 0]} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
              <sphereGeometry args={[1.3, 16, 14]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          6. ENTRANCE PLAZA & TELEMETRY TOTEM
      ══════════════════════════════════════════════════════════════ */}
      {/* Front Entrance Wayfinding Pillar */}
      <group position={[18, 0.9, 18]}>
        <mesh position={[0, 2.5, 0]} material={darkTitaniumMaterial} castShadow={shouldCastShadow}>
          <boxGeometry args={[0.8, 5.0, 0.8]} />
        </mesh>
        <mesh position={[0, 2.5, 0.42]} material={cyanGlowMaterial}>
          <boxGeometry args={[0.6, 4.5, 0.04]} />
        </mesh>
      </group>
      </StaticMergeGroup>
    </group>
  );
}

export default AdvancedAIResearchCentre;
