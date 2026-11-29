import { useMemo } from 'react';
import {
  pearlWhiteConcreteMaterial,
  titaniumStructuralMaterial,
  darkTitaniumMaterial,
  satinTitaniumMaterial,
  brushedAlloyMaterial,
  clearGlassMaterial,
  clearLobbyGlassMaterial,
  cyanGlowMaterial,
  warmGlowMaterial,
  whiteGlowMaterial,
  softSilverMaterial,
  louverAlloyMaterial,
  solarPanelMaterial,
  warmPlazaPavingMaterial,
  sandstoneMaterial,
  azureWaterMaterial,
  campusLawnMaterial,
  naturalFoliagePrimaryMaterial,
  naturalFoliageSecondaryMaterial,
  treeBarkMaterial,
  floweringLavenderMaterial,
} from '../materials';
import { useGraphicsQuality, useDistrict } from '../../context';

export interface TechfestConventionCentreProps {
  position?: [number, number, number];
  rotation?: number;
}

/**
 * TechfestConventionCentre — Major Flagship Exhibition & Convention Complex
 * Milestone 8 Master Plan: Facility A
 *
 * Architecture & Features:
 * 1. Grand Exhibition Hall (58m x 30m x 18m) with sweeping aerodynamic cantilevered space-frame roof
 * 2. Double-height entrance atrium with 3-story ultra-clear curtain glass and expressed mullions
 * 3. Visible interior mezzanines, keynote halls, and illuminated technology demo showcases
 * 4. Flanking East & West Keynote / Symposium Conference Wings
 * 5. Monumental Outdoor Event Plaza & Exhibition Forecourt (60m x 32m) with water cascades & flagpoles
 * 6. Outdoor engineering display plinths for large-scale exhibits
 */
export function TechfestConventionCentre({
  position = [-10, 0, -152],
  rotation = 0,
}: TechfestConventionCentreProps) {
  const { settings } = useGraphicsQuality();
  const { selectedDistrict, selectDistrict } = useDistrict();
  const shouldCastShadow = settings.shadowCasting === 'all';
  const isSelected = selectedDistrict === 'convention';

  // Exhibition entrance structural mullions (aligned cleanly across 40m glass atrium)
  const facadeMullions = useMemo(
    () => [-18, -12, -6, 0, 6, 12, 18],
    []
  );

  // Plaza ceremonial flagpoles
  const flagpoles = useMemo(
    () => [-20, -12, -4, 4, 12, 20],
    []
  );

  // Outdoor technology exhibition display plinths
  const expoPlinths = useMemo(
    () => [
      [-18, 16],
      [-6, 16],
      [6, 16],
      [18, 16],
    ],
    []
  );

  return (
    <group
      name="techfest-convention-expo-centre"
      position={position}
      rotation={[0, rotation, 0]}
      onClick={(e) => {
        e.stopPropagation();
        selectDistrict('convention');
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
            <ringGeometry args={[36.5, 37.8, 48]} />
            <meshBasicMaterial color="#00E5FF" transparent opacity={0.85} />
          </mesh>
        </group>
      )}

      {/* ══════════════════════════════════════════════════════════════
          1. FOUNDATION PODIUM & MULTI-TIER ARRIVAL FORECOURT
      ══════════════════════════════════════════════════════════════ */}
      {/* Heavy Architectural Podium Foundation */}
      <mesh position={[0, 0.45, 0]} material={darkTitaniumMaterial} receiveShadow castShadow>
        <boxGeometry args={[72, 0.9, 38]} />
      </mesh>
      {/* Brushed Platinum Coping Trim (Strictly below top at 0.88) */}
      <mesh position={[0, 0.84, 0]} material={softSilverMaterial}>
        <boxGeometry args={[72.6, 0.08, 38.6]} />
      </mesh>

      {/* Grand Entrance Arrival Steps (South Elevation) */}
      <mesh position={[0, 0.45, 20.2]} material={sandstoneMaterial} receiveShadow>
        <boxGeometry args={[36, 0.88, 3.2]} />
      </mesh>
      <mesh position={[0, 0.22, 22.4]} material={warmPlazaPavingMaterial} receiveShadow>
        <boxGeometry args={[42, 0.44, 2.0]} />
      </mesh>

      {/* ══════════════════════════════════════════════════════════════
          2. GRAND EXHIBITION HALL CORE & ATRIUM
      ══════════════════════════════════════════════════════════════ */}
      {/* Main Structural Enclosure (Pearl White Concrete, 42m width abuts wings flush at ±21) */}
      <mesh position={[0, 8.5, -4]} material={pearlWhiteConcreteMaterial} castShadow receiveShadow>
        <boxGeometry args={[42, 15.2, 26]} />
      </mesh>

      {/* Double-Height Ultra-Clear Glass Curtain Front Atrium */}
      <mesh position={[0, 7.8, 9.2]} material={clearLobbyGlassMaterial}>
        <boxGeometry args={[40, 13.8, 0.8]} />
      </mesh>

      {/* Internal Luminous Mezzanine Exhibition Gallery */}
      <mesh position={[0, 6.5, 3]} material={warmGlowMaterial}>
        <boxGeometry args={[46, 0.6, 10]} />
      </mesh>
      <mesh position={[0, 11.5, 1]} material={cyanGlowMaterial}>
        <boxGeometry args={[42, 0.5, 8]} />
      </mesh>

      {/* Expressed Structural Titanium Mullions (Vertical Facade Fins) */}
      {facadeMullions.map((mx, idx) => (
        <group key={`mullion-${idx}`} position={[mx, 7.8, 9.8]}>
          <mesh material={satinTitaniumMaterial} castShadow={shouldCastShadow}>
            <boxGeometry args={[0.35, 14.2, 0.9]} />
          </mesh>
          <mesh position={[0, 0, 0.48]} material={cyanGlowMaterial}>
            <boxGeometry args={[0.08, 14.0, 0.04]} />
          </mesh>
        </group>
      ))}

      {/* Heavy Fluted Portico Entrance Columns */}
      {[-16, -8, 8, 16].map((cx, idx) => (
        <mesh
          key={`entrance-col-${idx}`}
          position={[cx, 7.2, 11.5]}
          material={brushedAlloyMaterial}
          castShadow={shouldCastShadow}
        >
          <cylinderGeometry args={[0.45, 0.55, 13.0, 16]} />
        </mesh>
      ))}

      {/* ══════════════════════════════════════════════════════════════
          3. DISTINCTIVE SWEEPING AERODYNAMIC ROOF & CANOPY
      ══════════════════════════════════════════════════════════════ */}
      {/* Primary Sweeping Cantilever Roof Space-Frame */}
      <mesh position={[0, 16.8, 1.5]} material={titaniumStructuralMaterial} castShadow>
        <boxGeometry args={[52, 1.4, 34]} />
      </mesh>
      {/* Roof Front Cantilever Extension (Projects 6m over forecourt) */}
      <mesh position={[0, 16.5, 19.5]} material={satinTitaniumMaterial} castShadow>
        <boxGeometry args={[46, 0.9, 5]} />
      </mesh>
      {/* Under-Canopy Warm Luminescent Soffit Inset */}
      <mesh position={[0, 15.9, 15]} material={warmGlowMaterial}>
        <boxGeometry args={[40, 0.1, 10]} />
      </mesh>
      {/* Rooftop Solar Photovoltaic Array Matrix */}
      <mesh position={[0, 17.6, -2]} material={solarPanelMaterial}>
        <boxGeometry args={[44, 0.2, 22]} />
      </mesh>
      {/* Aerodynamic Perimeter Edge Cowling (Cyan Glow Strip) */}
      <mesh position={[0, 16.8, 22.1]} material={cyanGlowMaterial}>
        <boxGeometry args={[45.6, 0.15, 0.1]} />
      </mesh>

      {/* Monumental Signage Header (TECHFEST CONVENTION & EXPO CENTRE) */}
      <group position={[0, 15.2, 12.2]}>
        <mesh material={darkTitaniumMaterial}>
          <boxGeometry args={[28, 1.6, 0.4]} />
        </mesh>
        <mesh position={[0, 0, 0.22]} material={cyanGlowMaterial}>
          <boxGeometry args={[26.4, 0.8, 0.05]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          4. FLANKING KEYNOTE & SYMPOSIUM CONFERENCE WINGS
      ══════════════════════════════════════════════════════════════ */}
      {/* West Keynote Auditorium Wing */}
      <group position={[-28, 0.9, -4]}>
        <mesh position={[0, 4.5, 0]} material={pearlWhiteConcreteMaterial} castShadow receiveShadow>
          <boxGeometry args={[14, 8.2, 18]} />
        </mesh>
        {/* Louver Screens */}
        <mesh position={[-7.1, 4.5, 0]} material={louverAlloyMaterial}>
          <boxGeometry args={[0.3, 7.8, 16]} />
        </mesh>
        <mesh position={[0, 8.8, 0]} material={titaniumStructuralMaterial}>
          <boxGeometry args={[15, 0.6, 19]} />
        </mesh>
      </group>

      {/* East Technology Demo Wing (Flush abutting Main Hall at x=21) */}
      <group position={[28, 0.9, -4]}>
        <mesh position={[0, 4.5, 0]} material={pearlWhiteConcreteMaterial} castShadow receiveShadow>
          <boxGeometry args={[14, 8.2, 18]} />
        </mesh>
        {/* Glazed Corner Showroom Projecting Cleanly South-East */}
        <mesh position={[1.5, 4.2, 6.2]} material={clearGlassMaterial}>
          <boxGeometry args={[8.0, 7.5, 6.5]} />
        </mesh>
        <mesh position={[0, 8.8, 0]} material={titaniumStructuralMaterial}>
          <boxGeometry args={[15, 0.6, 19]} />
        </mesh>
      </group>

      {/* ══════════════════════════════════════════════════════════════
          5. OUTDOOR EVENT PLAZA, REFLECTING BASINS & EXHIBITS
      ══════════════════════════════════════════════════════════════ */}
      {/* Monumental Event Plaza Surface (Y [0.02..0.06]) */}
      <mesh position={[0, 0.04, 36]} material={warmPlazaPavingMaterial} receiveShadow>
        <boxGeometry args={[62, 0.04, 26]} />
      </mesh>
      {/* Decorative Paving Accent Border (Proud above plaza at Y [0.06..0.08]) */}
      <mesh position={[0, 0.07, 36]} material={sandstoneMaterial} receiveShadow>
        <boxGeometry args={[54, 0.02, 20]} />
      </mesh>

      {/* Dual Cascading Water Basins Flanking the Main Concourse */}
      {[-24, 24].map((wx, idx) => (
        <group key={`water-basin-${idx}`} position={[wx, 0.25, 36]}>
          {/* Stone Basin Coping */}
          <mesh material={sandstoneMaterial} receiveShadow>
            <boxGeometry args={[8.5, 0.45, 16]} />
          </mesh>
          {/* Reflective Azure Aquatic Surface */}
          <mesh position={[0, 0.24, 0]} material={azureWaterMaterial}>
            <boxGeometry args={[7.2, 0.04, 14.8]} />
          </mesh>
          {/* Center Illuminated Water Fountain Jets */}
          {[-4, 0, 4].map((fz, fIdx) => (
            <mesh key={`jet-${fIdx}`} position={[0, 0.8, fz]} material={whiteGlowMaterial}>
              <cylinderGeometry args={[0.08, 0.16, 1.2, 8]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Ceremonial Flagpoles with Techfest Pennants */}
      {flagpoles.map((fx, idx) => (
        <group key={`flagpole-${idx}`} position={[fx, 0.05, 51]}>
          {/* Stainless Pole Mast */}
          <mesh position={[0, 5, 0]} material={brushedAlloyMaterial} castShadow={shouldCastShadow}>
            <cylinderGeometry args={[0.06, 0.09, 10, 8]} />
          </mesh>
          {/* Techfest Cyan Pennant */}
          <mesh position={[0.7, 9.2, 0]} material={cyanGlowMaterial}>
            <boxGeometry args={[1.4, 0.8, 0.02]} />
          </mesh>
        </group>
      ))}

      {/* Outdoor Large-Scale Tech Expo Plinths */}
      {expoPlinths.map(([ex, ez], idx) => (
        <group key={`expo-plinth-${idx}`} position={[ex, 0.05, 30 + ez]}>
          {/* Raised Plinth Bed */}
          <mesh position={[0, 0.35, 0]} material={darkTitaniumMaterial} receiveShadow castShadow>
            <boxGeometry args={[4.2, 0.65, 4.2]} />
          </mesh>
          <mesh position={[0, 0.7, 0]} material={softSilverMaterial}>
            <boxGeometry args={[4.4, 0.08, 4.4]} />
          </mesh>
          {/* Cyan Corner Light Beads */}
          {[-1.9, 1.9].map((bx) =>
            [-1.9, 1.9].map((bz) => (
              <mesh key={`bead-${bx}-${bz}`} position={[bx, 0.76, bz]} material={cyanGlowMaterial}>
                <boxGeometry args={[0.2, 0.06, 0.2]} />
              </mesh>
            ))
          )}
          {/* Interactive Technology Prototype Sculpture */}
          <mesh position={[0, 1.6, 0]} material={satinTitaniumMaterial} castShadow={shouldCastShadow}>
            <octahedronGeometry args={[0.75, 0]} />
          </mesh>
        </group>
      ))}

      {/* Landscaped Green Perimeter & Tree Clusters */}
      {[-34, 34].map((gx, idx) => (
        <group key={`green-perimeter-${idx}`} position={[gx, 0.1, 10]}>
          <mesh material={campusLawnMaterial} receiveShadow>
            <boxGeometry args={[8, 0.2, 44]} />
          </mesh>
          {/* Precast Planter Border */}
          <mesh position={[0, 0.15, 0]} material={softSilverMaterial}>
            <boxGeometry args={[8.4, 0.12, 44.4]} />
          </mesh>
          {/* Perimeter Trees */}
          {[-16, -6, 6, 16].map((tz, tIdx) => (
            <group key={`tree-${tIdx}`} position={[0, 0.2, tz]}>
              <mesh position={[0, 1.8, 0]} material={treeBarkMaterial} castShadow={shouldCastShadow}>
                <cylinderGeometry args={[0.15, 0.28, 3.2, 8]} />
              </mesh>
              <mesh position={[0, 4.0, 0]} material={naturalFoliagePrimaryMaterial} castShadow={shouldCastShadow}>
                <sphereGeometry args={[1.6, 16, 14]} />
              </mesh>
              <mesh position={[0.4, 3.4, 0.3]} material={naturalFoliageSecondaryMaterial} castShadow={shouldCastShadow}>
                <sphereGeometry args={[1.2, 14, 12]} />
              </mesh>
            </group>
          ))}
          {/* Lavender Floral Strips */}
          <mesh position={[0, 0.25, 0]} material={floweringLavenderMaterial}>
            <boxGeometry args={[2.5, 0.15, 38]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default TechfestConventionCentre;
