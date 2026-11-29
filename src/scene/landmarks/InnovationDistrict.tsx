import {
  SteppedTower,
  IndustrialComplex,
  AerospaceComplex,
  CybersecurityComplex,
} from '../architecture/DistrictBuildings';
import { TowerGenerator } from '../architecture/TowerGenerator';
import { UniversityLibrary } from '../architecture/UniversityLibrary';
import { AcademicDistrict } from '../architecture/AcademicDistrict';
import { StudentLifeDistrict } from '../architecture/StudentLifeDistrict';
import { KnowledgeDistrict } from '../architecture/KnowledgeDistrict';
import { RecreationDistrict } from '../architecture/RecreationDistrict';
import { CentralInnovationPavilions } from '../architecture/CentralInnovationPavilions';
import { TechfestConventionCentre } from '../architecture/TechfestConventionCentre';
import { AdvancedAIResearchCentre } from '../architecture/AdvancedAIResearchCentre';
import { StartupEntrepreneurshipQuarter } from '../architecture/StartupEntrepreneurshipQuarter';
import { StudentResidentialVillage } from '../architecture/StudentResidentialVillage';
import {
  darkTitaniumMaterial,
  titaniumStructuralMaterial,
  metalExoskeletonMaterial,
  brushedAlloyMaterial,
  reflectiveGlassMaterial,
  hazardStripeMaterial,
  cyanGlowMaterial,
  orangeGlowMaterial,
  CITY_COLORS,
} from '../materials';
import { ModelLoader } from '../models';
import { useDistrict, useGraphicsQuality } from '../../context';

/**
 * InnovationDistrict — Complete 4-Quadrant Innovation Ecosystem (Milestone 3.0 Interactive)
 *
 * DISTRICT 01: Artificial Intelligence (North-West)
 * DISTRICT 02: Robotics and Automation (North-East) - Planetary Rover Testing Facility
 * DISTRICT 03: Aerospace Research Complex (South-West) - JWST Scientific Exhibition Pavilion
 * DISTRICT 04: Cybersecurity Fortified Matrix (South-East) - Data Bastions & Optical Conduits
 */
export function InnovationDistrict() {
  const { selectedDistrict, hoveredDistrict, selectDistrict, setHoveredDistrict } = useDistrict();
  const { settings } = useGraphicsQuality();
  const shouldCastShadow = settings.shadowCasting === 'all';

  return (
    <group name="innovation-districts-ecosystem">
      {/* ─────────────────────────────────────────────────────────────
          DISTRICT 01 — ARTIFICIAL INTELLIGENCE (North-West)
          Location centered around [-24, 0, -20]
      ────────────────────────────────────────────────────────────── */}
      <group
        name="district-01-ai"
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredDistrict('ai');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredDistrict(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          selectDistrict('ai');
        }}
      >
        {/* Interactive Holographic District Selection Ring */}
        {(selectedDistrict === 'ai' || hoveredDistrict === 'ai') && (
          <group position={[-24, 0.98, -20]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[16.5, 17.5, 48]} />
              <meshBasicMaterial
                color="#246BFD"
                transparent
                opacity={selectedDistrict === 'ai' ? 0.85 : 0.4}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[17.8, 18.2, 48]} />
              <meshBasicMaterial
                color="#39DDF4"
                transparent
                opacity={selectedDistrict === 'ai' ? 0.5 : 0.25}
              />
            </mesh>
          </group>
        )}

        {/* Primary Stepped AI Research Centre (4-Story Academic Wing) */}
        <SteppedTower
          position={[-26, 0.9, -22]}
          baseSize={[8.6, 8.6]}
          height={20}
          rotation={0.1}
        />

        {/* Neural Computation Center (3-Story Lab Pavilion) */}
        <SteppedTower
          position={[-16.5, 0.9, -13.5]}
          baseSize={[6.8, 6.8]}
          height={15}
          rotation={-0.12}
        />

        {/* Algorithmic Ingest & Student Data Lab */}
        <SteppedTower
          position={[-33.5, 0.9, -13]}
          baseSize={[6.2, 6.2]}
          height={12}
          rotation={0.18}
        />

        {/* Academic Shaded Skybridge connecting AI Wings */}
        <group position={[-21.2, 11, -17.8]} rotation={[0, 0.65, 0]}>
          <mesh material={titaniumStructuralMaterial} castShadow>
            <boxGeometry args={[1.8, 1.6, 11]} />
          </mesh>
          <mesh position={[0, 0, 0]} material={reflectiveGlassMaterial}>
            <boxGeometry args={[1.85, 1.2, 10.5]} />
          </mesh>
          <mesh position={[0, -0.75, 0]} material={cyanGlowMaterial}>
            <boxGeometry args={[1.88, 0.1, 11]} />
          </mesh>
          <mesh position={[0, 0.75, 0]} material={cyanGlowMaterial}>
            <boxGeometry args={[1.88, 0.1, 11]} />
          </mesh>
        </group>

        {/* Computational Seminar & Lecture Wing */}
        <TowerGenerator
          position={[-16, 0.9, -27]}
          width={5.6}
          depth={5.6}
          height={13}
          accentColor="cyan"
        />
      </group>

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT 02 — ROBOTICS AND AUTOMATION (North-East)
          Location centered around [24, 0, -20]
      ────────────────────────────────────────────────────────────── */}
      <group
        name="district-02-robotics"
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredDistrict('robotics');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredDistrict(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          selectDistrict('robotics');
        }}
      >
        {/* Interactive Holographic District Selection Ring */}
        {(selectedDistrict === 'robotics' || hoveredDistrict === 'robotics') && (
          <group position={[24, 0.98, -20]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[16.5, 17.5, 48]} />
              <meshBasicMaterial
                color="#FF9B54"
                transparent
                opacity={selectedDistrict === 'robotics' ? 0.85 : 0.4}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[17.8, 18.2, 48]} />
              <meshBasicMaterial
                color="#FFB370"
                transparent
                opacity={selectedDistrict === 'robotics' ? 0.5 : 0.25}
              />
            </mesh>
          </group>
        )}

        {/* Main Industrial Innovation Complex (Shifted North to clear Rover Arena) */}
        <IndustrialComplex position={[24, 0.9, -23.5]} rotation={-0.12} />

        {/* ── PLANETARY EXPLORATION & ROBOTICS TESTING BED (NASA Mars 2020 Rover) ── */}
        <group
          position={[18, 0.9, -10.0]}
          rotation={[0, -0.35, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            selectDistrict('nasa-rover');
          }}
        >
          {/* Multi-tiered Basalt / Martian Analog Simulation Plinth */}
          <mesh position={[0, 0.25, 0]} material={darkTitaniumMaterial} receiveShadow={settings.shadows} castShadow={shouldCastShadow}>
            <boxGeometry args={[8.8, 0.5, 8.8]} />
          </mesh>
          <mesh position={[0, 0.55, 0]} material={titaniumStructuralMaterial} receiveShadow={settings.shadows}>
            <boxGeometry args={[8.0, 0.15, 8.0]} />
          </mesh>

          {/* Industrial Hazard Warning Striping Perimeter */}
          <mesh position={[0, 0.64, 3.9]} material={hazardStripeMaterial}>
            <boxGeometry args={[7.8, 0.05, 0.4]} />
          </mesh>
          <mesh position={[0, 0.64, -3.9]} material={hazardStripeMaterial}>
            <boxGeometry args={[7.8, 0.05, 0.4]} />
          </mesh>
          <mesh position={[-3.9, 0.64, 0]} rotation={[0, Math.PI / 2, 0]} material={hazardStripeMaterial}>
            <boxGeometry args={[7.8, 0.05, 0.4]} />
          </mesh>
          <mesh position={[3.9, 0.64, 0]} rotation={[0, Math.PI / 2, 0]} material={hazardStripeMaterial}>
            <boxGeometry args={[7.8, 0.05, 0.4]} />
          </mesh>

          {/* Four Corner Calibration Floodlight Pylons */}
          {[
            [-3.8, -3.8],
            [3.8, -3.8],
            [3.8, 3.8],
            [-3.8, 3.8],
          ].map(([px, pz], pIdx) => (
            <group key={`rover-pylon-${pIdx}`} position={[px, 0.6, pz]}>
              <mesh position={[0, 0.8, 0]} material={metalExoskeletonMaterial}>
                <cylinderGeometry args={[0.08, 0.12, 1.6, 8]} />
              </mesh>
              <mesh position={[0, 1.65, 0]} material={orangeGlowMaterial}>
                <boxGeometry args={[0.22, 0.12, 0.22]} />
              </mesh>
            </group>
          ))}

          {/* Low Stanchion Boundary Guardrails (Perimeter safety barrier) */}
          {[-2.0, 0, 2.0].map((rx) => (
            <group key={`rover-rail-s-${rx}`} position={[rx, 0.65, 3.85]}>
              <mesh position={[0, 0.25, 0]} material={brushedAlloyMaterial}>
                <cylinderGeometry args={[0.03, 0.04, 0.5, 6]} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 1.1, 3.85]} material={brushedAlloyMaterial}>
            <boxGeometry args={[7.2, 0.03, 0.03]} />
          </mesh>
          <mesh position={[0, 1.1, -3.85]} material={brushedAlloyMaterial}>
            <boxGeometry args={[7.2, 0.03, 0.03]} />
          </mesh>

          {/* Educational Interpretive Plaque & Stainless Pedestal (NASA MARS 2020 • PERSEVERANCE ROVER) */}
          <group position={[0, 0.65, 4.35]}>
            <mesh position={[0, 0.35, 0]} material={brushedAlloyMaterial}>
              <cylinderGeometry args={[0.06, 0.08, 0.7, 8]} />
            </mesh>
            <mesh position={[0, 0.72, 0]} rotation={[-0.42, 0, 0]} material={darkTitaniumMaterial}>
              <boxGeometry args={[1.3, 0.04, 0.65]} />
            </mesh>
            <mesh position={[0, 0.73, 0]} rotation={[-0.42, 0, 0]} material={orangeGlowMaterial}>
              <boxGeometry args={[1.15, 0.015, 0.16]} />
            </mesh>
            <mesh position={[0, 0.74, 0]} rotation={[-0.42, 0, 0]} material={reflectiveGlassMaterial}>
              <boxGeometry args={[1.28, 0.015, 0.62]} />
            </mesh>
          </group>

          {/* Sample Return Depot & Target Calibration Stanchions */}
          <mesh position={[2.8, 0.85, 2.8]} material={metalExoskeletonMaterial} castShadow={shouldCastShadow}>
            <cylinderGeometry args={[0.35, 0.45, 0.45, 8]} />
          </mesh>
          <mesh position={[2.8, 1.1, 2.8]} material={orangeGlowMaterial}>
            <cylinderGeometry args={[0.2, 0.2, 0.1, 8]} />
          </mesh>

          {/* Dedicated Rover Spot Illumination */}
          <pointLight
            position={[0, 3.5, 0]}
            color={CITY_COLORS.accentOrange}
            distance={16}
            decay={2}
            intensity={1.2}
          />

          {/* NASA Mars 2020 Perseverance Autonomous Exploration Rover (Real-scale display, wheels flush on 0.625 plinth) */}
          <ModelLoader
            url="/models/robotics/perseverance_rover.glb"
            position={[0, 0.625, 0]}
            rotation={[0, 0.2, 0]}
            scale={1.35}
            castShadow
            receiveShadow
          />
        </group>

        {/* Autonomous Prototyping & Student Engineering Lab */}
        <TowerGenerator
          position={[34.5, 0.9, -12]}
          width={6.4}
          depth={6.4}
          height={15}
          rotation={0.15}
          accentColor="orange"
        />

        {/* Heavy Mechatronics Workshop */}
        <TowerGenerator
          position={[15, 0.9, -29]}
          width={6.0}
          depth={6.0}
          height={12}
          rotation={-0.1}
          accentColor="orange"
        />

        {/* Shaded Engineering Skyway (Connects Industrial Core to Prototyping Lab) */}
        <group position={[30.5, 9.5, -15.5]} rotation={[0, -0.35, 0]}>
          <mesh material={titaniumStructuralMaterial} castShadow>
            <boxGeometry args={[1.9, 1.3, 9]} />
          </mesh>
          <mesh position={[0, 0.7, 0]} material={orangeGlowMaterial}>
            <boxGeometry args={[1.7, 0.1, 8.8]} />
          </mesh>
        </group>
      </group>

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT 03 — AEROSPACE (South-West)
          Location centered around [-24, 0, 22]
      ────────────────────────────────────────────────────────────── */}
      <group
        name="district-03-aerospace"
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredDistrict('aerospace');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredDistrict(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          selectDistrict('aerospace');
        }}
      >
        {/* Interactive Holographic District Selection Ring */}
        {(selectedDistrict === 'aerospace' || hoveredDistrict === 'aerospace') && (
          <group position={[-24, 0.98, 22]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[16.5, 17.5, 48]} />
              <meshBasicMaterial
                color="#39DDF4"
                transparent
                opacity={selectedDistrict === 'aerospace' ? 0.85 : 0.4}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[17.8, 18.2, 48]} />
              <meshBasicMaterial
                color="#246BFD"
                transparent
                opacity={selectedDistrict === 'aerospace' ? 0.5 : 0.25}
              />
            </mesh>
          </group>
        )}

        {/* Main Aerospace Complex (Grid-aligned for crisp separation from JWST & Labs) */}
        <AerospaceComplex position={[-24, 0.9, 22]} rotation={0} />

        {/* ── SCIENTIFIC EXHIBITION & QUANTUM CRADLE (NASA James Webb Space Telescope) ── */}
        <group
          position={[-22, 0.9, 27]}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            selectDistrict('nasa-jwst');
          }}
        >
          <mesh position={[0, 0.4, 0]} material={darkTitaniumMaterial} receiveShadow castShadow>
            <cylinderGeometry args={[4.4, 5.0, 0.8, 8]} />
          </mesh>
          <mesh position={[0, 0.82, 0]} material={brushedAlloyMaterial}>
            <cylinderGeometry args={[4.45, 4.45, 0.08, 8]} />
          </mesh>
          <mesh position={[0, 0.88, 0]} rotation={[-Math.PI / 2, 0, 0]} material={cyanGlowMaterial}>
            <ringGeometry args={[3.8, 4.2, 32]} />
          </mesh>

          {/* 4 Quantum Levitation Emitter Pylons */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, idx) => (
            <group key={`jwst-emitter-${idx}`} rotation={[0, ang, 0]}>
              <mesh position={[3.3, 1.8, 0]} rotation={[0, 0, -0.25]} material={metalExoskeletonMaterial} castShadow>
                <boxGeometry args={[0.3, 2.2, 0.5]} />
              </mesh>
              <mesh position={[3.0, 2.8, 0]} material={cyanGlowMaterial}>
                <sphereGeometry args={[0.18, 8, 8]} />
              </mesh>
            </group>
          ))}

          {/* Educational Scientific Lectern (NASA / ESA / CSA • JAMES WEBB SPACE TELESCOPE) */}
          <group position={[0, 0.9, 4.2]}>
            <mesh position={[0, 0.45, 0]} material={brushedAlloyMaterial}>
              <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
            </mesh>
            <mesh position={[0, 0.92, 0]} rotation={[-0.42, 0, 0]} material={darkTitaniumMaterial}>
              <boxGeometry args={[1.4, 0.04, 0.7]} />
            </mesh>
            <mesh position={[0, 0.93, 0]} rotation={[-0.42, 0, 0]} material={cyanGlowMaterial}>
              <boxGeometry args={[1.25, 0.015, 0.18]} />
            </mesh>
            <mesh position={[0, 0.94, 0]} rotation={[-0.42, 0, 0]} material={reflectiveGlassMaterial}>
              <boxGeometry args={[1.38, 0.015, 0.68]} />
            </mesh>
          </group>

          {/* Dedicated Exhibition Spot Lighting */}
          <pointLight
            position={[0, 7.5, 0]}
            color={CITY_COLORS.electricCyan}
            distance={20}
            decay={2}
            intensity={1.4}
          />

          {/* NASA James Webb Space Telescope Model Floating in Levitation Field */}
          <group position={[0, 4.2, 0]} rotation={[0.2, -0.65, 0.1]}>
            <ModelLoader
              url="/models/aerospace/jwst.glb"
              position={[0, 0, 0]}
              rotation={[0, 0, 0]}
              scale={0.28}
              castShadow
              receiveShadow
            />
          </group>
        </group>

        {/* Propulsion Dynamics Academic Lab */}
        <TowerGenerator
          position={[-12, 0.9, 23]}
          width={5.0}
          depth={5.0}
          height={14}
          rotation={0}
          accentColor="blue"
        />

        {/* Satellite Communications & Flight Systems Wing */}
        <TowerGenerator
          position={[-12, 0.9, 33]}
          width={5.2}
          depth={5.2}
          height={16}
          rotation={0}
          accentColor="cyan"
        />
      </group>

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT 04 — CYBERSECURITY (South-East)
          Location centered around [24, 0, 22]
      ────────────────────────────────────────────────────────────── */}
      <group
        name="district-04-cybersecurity"
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredDistrict('cyber');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredDistrict(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          selectDistrict('cyber');
        }}
      >
        {/* Interactive Holographic District Selection Ring */}
        {(selectedDistrict === 'cyber' || hoveredDistrict === 'cyber') && (
          <group position={[24, 0.98, 22]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[16.5, 17.5, 48]} />
              <meshBasicMaterial
                color="#246BFD"
                transparent
                opacity={selectedDistrict === 'cyber' ? 0.85 : 0.4}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[17.8, 18.2, 48]} />
              <meshBasicMaterial
                color="#39DDF4"
                transparent
                opacity={selectedDistrict === 'cyber' ? 0.5 : 0.25}
              />
            </mesh>
          </group>
        )}

        {/* Fortified Central Matrix Core, Cryptography Spire & Perimeter Node */}
        <CybersecurityComplex position={[21, 0.9, 22]} rotation={-0.25} />

        {/* Network Systems & Defense Lab Wing */}
        <TowerGenerator
          position={[30.5, 0.9, 14]}
          width={5.4}
          depth={5.4}
          height={13}
          rotation={0.25}
          accentColor="cyan"
        />

        {/* Encrypted Data Science & Computing Archive */}
        <TowerGenerator
          position={[15, 0.9, 32]}
          width={6.0}
          depth={6.0}
          height={15}
          rotation={-0.15}
          accentColor="blue"
        />
      </group>

      {/* ─────────────────────────────────────────────────────────────
          CENTRAL CAMPUS CIVIC ANCHOR: UNIVERSITY CENTRAL LIBRARY
          Location centered around [-28, 0.9, 0] on West Promenade
      ────────────────────────────────────────────────────────────── */}
      <UniversityLibrary position={[-28, 0.9, 0]} rotation={0} />

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT A CIVIC PAVILIONS: EXHIBITION & CONVENTION CENTRES
      ────────────────────────────────────────────────────────────── */}
      <CentralInnovationPavilions />

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT B — ACADEMIC DISTRICT & GRAND AUDITORIUM (North-East)
          Location centered around [28, 0, -54]
      ────────────────────────────────────────────────────────────── */}
      <AcademicDistrict position={[28, 0, -54]} />

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT D — STUDENT LIFE & RESIDENTIAL DISTRICT (East)
          Location centered around [58, 0, 28]
      ────────────────────────────────────────────────────────────── */}
      <StudentLifeDistrict position={[58, 0, 28]} />

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT E — KNOWLEDGE & STARTUP INCUBATION DISTRICT (West)
          Location centered around [-60, 0, 27]
      ────────────────────────────────────────────────────────────── */}
      <KnowledgeDistrict position={[-60, 0, 27]} />

      {/* ─────────────────────────────────────────────────────────────
          DISTRICT F — RECREATION & CAMPUS LAKE DISTRICT (South)
          Location centered around [10, 0, 62]
      ────────────────────────────────────────────────────────────── */}
      <RecreationDistrict position={[10, 0, 62]} />

      {/* ─────────────────────────────────────────────────────────────
          MILESTONE 8 EXPANDED MASTER PLAN FACILITIES
      ────────────────────────────────────────────────────────────── */}
      {/* Facility A: Flagship Techfest Convention & Expo Centre (North Civic Axis) */}
      <TechfestConventionCentre position={[-10, 0, -152]} />

      {/* Facility C: Advanced AI & Computing Research Institute (North-West Sector) */}
      <AdvancedAIResearchCentre position={[-126, 0, -72]} />

      {/* Facility B: Startup & Entrepreneurship Innovation Quarter (West Sector) */}
      <StartupEntrepreneurshipQuarter position={[-136, 0, 34]} />

      {/* Facility F: Student Residential Village & Graduate Quarters (East Sector) */}
      <StudentResidentialVillage position={[134, 0, 30]} />
    </group>
  );
}
