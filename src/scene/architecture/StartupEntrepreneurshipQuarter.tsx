import { useMemo } from 'react';
import {
  creamStoneMaterial,
  tealAccentMaterial,
  blondeWoodMaterial,
  teakTimberMaterial,
  darkTitaniumMaterial,
  titaniumStructuralMaterial,
  brushedAlloyMaterial,
  clearGlassMaterial,
  clearLobbyGlassMaterial,
  warmGlowMaterial,
  whiteGlowMaterial,
  softSilverMaterial,
  solarPanelMaterial,
  warmPlazaPavingMaterial,
  sandstoneMaterial,
  campusWoodBenchMaterial,
  floweringLavenderMaterial,
} from '../materials';
import { useGraphicsQuality, useDistrict } from '../../context';

export interface StartupEntrepreneurshipQuarterProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * StartupEntrepreneurshipQuarter — Modern Low-Rise Innovation Studios & Venture Hub
 * Milestone 8 Master Plan: Facility B
 *
 * Architecture & Features:
 * 1. Startup Incubator with cantilevered glazed presentation pitch cube & rooftop garden
 * 2. Entrepreneurship Centre with blonde timber solar pergola & presentation atrium
 * 3. Twin Collaborative Innovation Studios with sawtooth clerestory roofs
 * 4. Landscaped collaborative courtyard with teak study pods & tensile shaded terraces
 * 5. Sunken circular discussion forum & outdoor meeting tables
 */
export function StartupEntrepreneurshipQuarter({
  position = [-136, 0, 34],
  rotation = -0.1,
}: StartupEntrepreneurshipQuarterProps) {
  const { settings } = useGraphicsQuality();
  const { selectedDistrict, selectDistrict } = useDistrict();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const isSelected = selectedDistrict === 'startup-quarter';

  // Outdoor discussion pods
  const studyPods = useMemo(
    () => [
      [-6, -6],
      [6, -6],
      [-6, 6],
      [6, 6],
    ],
    []
  );

  return (
    <group
      name="startup-entrepreneurship-quarter"
      position={position}
      rotation={[0, rotation, 0]}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('startup-quarter');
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
            <meshBasicMaterial color="#0D9488" transparent opacity={0.85} />
          </mesh>
        </group>
      )}

      {/* ══════════════════════════════════════════════════════════════
          1. FOUNDATION PODIUM & PLAZA BED
      ══════════════════════════════════════════════════════════════ */}
      <mesh position={[0, 0.45, 0]} material={darkTitaniumMaterial} receiveShadow castShadow>
        <boxGeometry args={[56, 0.9, 46]} />
      </mesh>
      <mesh position={[0, 0.84, 0]} material={softSilverMaterial}>
        <boxGeometry args={[56.5, 0.08, 46.5]} />
      </mesh>

      {/* ══════════════════════════════════════════════════════════════
          2. TECHFEST STARTUP INCUBATOR (West Wing)
          Cream Stone Body, Teal Accent Louvers & Cantilevered Pitch Cube
      ══════════════════════════════════════════════════════════════ */}
      <group position={[-16, 0.9, -8]}>
        {/* Main 3-Story Incubator Block */}
        <mesh position={[0, 6, 0]} material={creamStoneMaterial} castShadow receiveShadow>
          <boxGeometry args={[18, 12, 14]} />
        </mesh>
        {/* Recessed Ground Floor Collaborative Glass Atrium */}
        <mesh position={[0, 2.2, 7.1]} material={clearLobbyGlassMaterial}>
          <boxGeometry args={[16, 4.2, 0.5]} />
        </mesh>
        {/* Cantilevered Glass Pitch & Demo Cube (Projects 3m forward on Level 2/3) */}
        <group position={[3.5, 7.5, 7.5]}>
          <mesh material={clearGlassMaterial}>
            <boxGeometry args={[8.5, 5.5, 4.5]} />
          </mesh>
          <mesh position={[0, -2.8, 0]} material={tealAccentMaterial} castShadow>
            <boxGeometry args={[8.8, 0.4, 4.8]} />
          </mesh>
          <mesh position={[0, 2.8, 0]} material={titaniumStructuralMaterial}>
            <boxGeometry args={[8.8, 0.4, 4.8]} />
          </mesh>
          {/* Internal Warm Pitch Lighting */}
          <mesh position={[0, 0, 0]} material={warmGlowMaterial}>
            <boxGeometry args={[7.5, 0.2, 3.5]} />
          </mesh>
        </group>
        {/* Teal Vertical Sunshade Louvers */}
        {[-7, -5, -3, -1].map((lx, idx) => (
          <mesh key={`inc-louver-${idx}`} position={[lx, 8, 7.2]} material={tealAccentMaterial}>
            <boxGeometry args={[0.15, 4.5, 0.6]} />
          </mesh>
        ))}
        {/* Rooftop Garden Parapet & Solar Panels */}
        <mesh position={[0, 12.4, 0]} material={titaniumStructuralMaterial}>
          <boxGeometry args={[18.5, 0.8, 14.5]} />
        </mesh>
        <mesh position={[-3, 13.0, 0]} material={solarPanelMaterial}>
          <boxGeometry args={[10, 0.2, 12]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          3. ENTREPRENEURSHIP CENTRE & VENTURE HUB (North-East Wing)
          2-Story Pavilion with Blonde Wood Solar Pergola
      ══════════════════════════════════════════════════════════════ */}
      <group position={[12, 0.9, -10]}>
        {/* Main 2-Story Structure */}
        <mesh position={[0, 4.5, 0]} material={creamStoneMaterial} castShadow receiveShadow>
          <boxGeometry args={[22, 9, 12]} />
        </mesh>
        {/* Double-Height Glass Curtain Facade */}
        <mesh position={[0, 4.2, 6.1]} material={clearLobbyGlassMaterial}>
          <boxGeometry args={[19, 7.8, 0.5]} />
        </mesh>
        {/* Warm Interior Mezzanine Glow */}
        <mesh position={[0, 4.2, 2]} material={warmGlowMaterial}>
          <boxGeometry args={[18, 0.3, 7]} />
        </mesh>
        {/* Blonde Timber Solar Pergola Overhang */}
        <group position={[0, 9.2, 3]}>
          <mesh material={blondeWoodMaterial} castShadow>
            <boxGeometry args={[23, 0.4, 10]} />
          </mesh>
          {/* Transverse Timber Beams */}
          {[-9, -6, -3, 0, 3, 6, 9].map((bx, idx) => (
            <mesh key={`pergola-beam-${idx}`} position={[bx, -0.4, 0]} material={blondeWoodMaterial}>
              <boxGeometry args={[0.2, 0.4, 10.2]} />
            </mesh>
          ))}
        </group>
        {/* Exposed Alloy Support Columns */}
        {[-8, -3, 3, 8].map((cx, idx) => (
          <mesh key={`hub-col-${idx}`} position={[cx, 4.5, 7.8]} material={brushedAlloyMaterial} castShadow={shouldCastShadow}>
            <cylinderGeometry args={[0.15, 0.2, 9, 8]} />
          </mesh>
        ))}
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. COLLABORATIVE INNOVATION STUDIOS (South Wing)
          Twin Low-Rise Studio Workshops with Sawtooth Roofs
      ══════════════════════════════════════════════════════════════ */}
      {[-12, 12].map((sx, idx) => (
        <group key={`studio-${idx}`} position={[sx, 0.9, 14]}>
          <mesh position={[0, 3.2, 0]} material={creamStoneMaterial} castShadow receiveShadow>
            <boxGeometry args={[14, 6.4, 10]} />
          </mesh>
          {/* Large Studio Windows */}
          <mesh position={[0, 3.2, 5.1]} material={clearGlassMaterial}>
            <boxGeometry args={[11, 4.2, 0.4]} />
          </mesh>
          {/* Timber Entry Portico */}
          <mesh position={[0, 6.6, 0]} material={blondeWoodMaterial} castShadow>
            <boxGeometry args={[14.8, 0.5, 10.8]} />
          </mesh>
        </group>
      ))}

      {/* ══════════════════════════════════════════════════════════════
          5. CENTRAL COLLABORATION COURTYARD & STUDY PODS
      ══════════════════════════════════════════════════════════════ */}
      <group position={[0, 0.9, 5]}>
        {/* Courtyard Warm Stone Paving */}
        <mesh position={[0, 0.05, 0]} material={warmPlazaPavingMaterial} receiveShadow>
          <boxGeometry args={[24, 0.05, 16]} />
        </mesh>

        {/* Central Circular Sunken Discussion Pit */}
        <group position={[0, 0.1, 0]}>
          <mesh material={sandstoneMaterial} receiveShadow>
            <cylinderGeometry args={[4.2, 4.5, 0.35, 24]} />
          </mesh>
          {/* Solid Horizontal Circular Teak Bench Inset */}
          <mesh
            position={[0, 0.22, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[1, 1, 0.25]}
            material={campusWoodBenchMaterial}
            castShadow={shouldCastShadow}
          >
            <torusGeometry args={[3.25, 0.45, 8, 24]} />
          </mesh>
          {/* Center Warm Ambient Glow Table */}
          <mesh position={[0, 0.3, 0]} material={whiteGlowMaterial}>
            <cylinderGeometry args={[0.9, 0.9, 0.35, 16]} />
          </mesh>
        </group>

        {/* Shaded Study Gazebos / Pods */}
        {studyPods.map(([px, pz], idx) => (
          <group key={`study-pod-${idx}`} position={[px, 0.1, pz]}>
            <mesh position={[0, 0.2, 0]} material={teakTimberMaterial}>
              <boxGeometry args={[2.2, 0.3, 2.2]} />
            </mesh>
            <mesh position={[0, 2.2, 0]} material={blondeWoodMaterial} castShadow={shouldCastShadow}>
              <boxGeometry args={[2.5, 0.15, 2.5]} />
            </mesh>
            {/* Canopy Legs */}
            {[-1, 1].map((lx) =>
              [-1, 1].map((lz) => (
                <mesh key={`leg-${lx}-${lz}`} position={[lx, 1.1, lz]} material={brushedAlloyMaterial}>
                  <cylinderGeometry args={[0.04, 0.04, 2.0, 6]} />
                </mesh>
              ))
            )}
          </group>
        ))}

        {/* Landscaped Lavender Planters */}
        {[-9, 9].map((fx, idx) => (
          <group key={`flower-${idx}`} position={[fx, 0.2, 0]}>
            <mesh material={floweringLavenderMaterial}>
              <boxGeometry args={[1.5, 0.3, 8]} />
            </mesh>
            <mesh position={[0, -0.05, 0]} material={sandstoneMaterial}>
              <boxGeometry args={[1.8, 0.2, 8.4]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default StartupEntrepreneurshipQuarter;
