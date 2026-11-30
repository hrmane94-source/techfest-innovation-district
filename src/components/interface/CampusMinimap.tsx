import { useState, useEffect } from 'react';
import { useDistrict } from '../../context';
import type { DistrictId } from '../../types/district';

interface MinimapNode {
  id: DistrictId;
  code: string;
  label: string;
  x: number; // 3D X
  z: number; // 3D Z
  color: string;
}

// Spatially calibrated campus district nodes across 460m master plan (M9 Repaired Coordinates)
const MINIMAP_NODES: MinimapNode[] = [
  { id: 'core', code: 'A', label: 'Central Innovation Core', x: 0, z: 0, color: '#00E5FF' },
  { id: 'academic', code: 'B', label: 'Academic & Auditorium', x: 28, z: -54, color: '#38BDF8' },
  { id: 'research', code: 'C', label: 'Advanced Research Labs', x: -24, z: 0, color: '#00E5FF' },
  { id: 'student-life', code: 'D', label: 'Student Life & Dining', x: 58, z: 28, color: '#F59E0B' },
  { id: 'knowledge', code: 'E', label: 'Knowledge & Library', x: -60, z: 27, color: '#38BDF8' },
  { id: 'recreation', code: 'F', label: 'Recreation & Campus Lake', x: 10, z: 62, color: '#10B981' },
  { id: 'convention', code: 'EX', label: 'Convention & Expo Centre', x: -10, z: -152, color: '#00E5FF' },
  { id: 'ai-center', code: 'AI', label: 'Advanced AI Research', x: -126, z: -72, color: '#246BFD' },
  { id: 'startup-quarter', code: 'VQ', label: 'Startup Innovation Quarter', x: -136, z: 34, color: '#0D9488' },
  { id: 'residential-village', code: 'SV', label: 'Student Residential Village', x: 134, z: 30, color: '#F59E0B' },
  { id: 'sports-complex', code: 'SP', label: 'Sports & Athletics Stadium', x: 48, z: 124, color: '#B91C1C' },
  { id: 'botanical-gardens', code: 'BG', label: 'Botanical Wetlands & Dome', x: -28, z: 120, color: '#10B981' },
];

/**
 * CampusMinimap — Compact, Spatially Calibrated 2D Radar Orientation Minimap
 * Accurately represents the 460m x 460m campus footprint, ring roads, and master plan nodes.
 */
export function CampusMinimap() {
  const [isExpanded, setIsExpanded] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const { selectedDistrict, selectDistrict, resetToOverview } = useDistrict();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setIsExpanded(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Map 3D coordinates [-230..230] to SVG viewBox [0..180]
  // Center is (90, 90). North (-Z) is UP (smaller V).
  const mapScale = 156 / 460; // ~0.3391 px per meter
  const toSvgX = (x: number) => 90 + x * mapScale;
  const toSvgY = (z: number) => 90 + z * mapScale;

  const isDrawerOpen = selectedDistrict !== 'overview';
  const showRadarGrid = isExpanded && !isDrawerOpen;

  return (
    <div
      aria-label="Campus Orientation Minimap"
      className={`pointer-events-auto fixed z-30 font-sans transition-all duration-300 ${
        isDrawerOpen
          ? 'bottom-5 right-8 hidden xl:block'
          : 'bottom-24 sm:bottom-7 right-3 sm:right-6 xl:right-8'
      }`}
    >
      <div className="rounded-2xl border border-white/15 bg-[#050A14]/92 backdrop-blur-2xl p-2.5 sm:p-3 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
        {/* Minimap Header & Collapse Toggle */}
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10 font-mono text-[9px] uppercase tracking-wider text-[#94A3B8]">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>CAMPUS RADAR</span>
          </div>
          <div className="flex items-center gap-1.5">
            {selectedDistrict !== 'overview' && (
              <button
                type="button"
                onClick={resetToOverview}
                className="text-cyan-400 hover:text-white transition-colors cursor-pointer text-[8px]"
                title="Reset to campus overview"
              >
                RESET
              </button>
            )}
            <button
              type="button"
              onClick={() => (isDrawerOpen ? resetToOverview() : setIsExpanded((prev) => !prev))}
              className="text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
              aria-label={showRadarGrid ? 'Collapse Minimap' : 'Expand Minimap'}
              title={isDrawerOpen ? 'Close info drawer to view full radar' : 'Toggle Radar'}
            >
              {showRadarGrid ? '−' : '+'}
            </button>
          </div>
        </div>

        {showRadarGrid && (
          <div className="pt-2 animate-in fade-in duration-200">
            {/* SVG Radar Graphic */}
            <div className="relative h-[150px] w-[150px] sm:h-[160px] sm:w-[160px]">
              <svg
                viewBox="0 0 180 180"
                className="h-full w-full rounded-xl bg-[#081120] border border-white/10"
              >
                <defs>
                  {/* Subtle Grid Pattern */}
                  <pattern id="radarGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                    <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                  </pattern>
                </defs>

                {/* Subfloor Grid */}
                <rect width="180" height="180" fill="url(#radarGrid)" />

                {/* Campus Perimeter Boundary (460m equivalent) */}
                <rect
                  x="10"
                  y="10"
                  width="160"
                  height="160"
                  rx="12"
                  fill="none"
                  stroke="rgba(56,189,248,0.18)"
                  strokeWidth="1"
                />

                {/* Grand Outer Campus Parkway Loop (R=186m) */}
                <circle
                  cx="90"
                  cy="90"
                  r={186 * mapScale}
                  fill="none"
                  stroke="rgba(0,229,255,0.25)"
                  strokeWidth="1"
                  strokeDasharray="4 2"
                />

                {/* Mid Ring Road (R=96m) */}
                <circle
                  cx="90"
                  cy="90"
                  r={96 * mapScale}
                  fill="none"
                  stroke="rgba(56,189,248,0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Inner Central Civic Plaza Ring (R=24m) */}
                <circle
                  cx="90"
                  cy="90"
                  r={24 * mapScale}
                  fill="rgba(57,221,244,0.06)"
                  stroke="rgba(0,229,255,0.4)"
                  strokeWidth="1"
                />

                {/* Cardinal Axes (Segmented Open Avenues) */}
                <line x1="90" y1="10" x2="90" y2="22" stroke="rgba(255,255,255,0.10)" strokeWidth="0.8" />
                <line x1="90" y1="122" x2="90" y2="170" stroke="rgba(255,255,255,0.10)" strokeWidth="0.8" />
                <line x1="10" y1="90" x2="76" y2="90" stroke="rgba(255,255,255,0.10)" strokeWidth="0.8" />
                <line x1="104" y1="90" x2="170" y2="90" stroke="rgba(255,255,255,0.10)" strokeWidth="0.8" />

                {/* Campus Lake & Botanical Wetlands (District F & Facility G) */}
                <ellipse
                  cx={toSvgX(-16)}
                  cy={toSvgY(91)}
                  rx="14"
                  ry="11"
                  fill="rgba(16,185,129,0.22)"
                  stroke="rgba(16,185,129,0.6)"
                  strokeWidth="0.8"
                />

                {/* Sports Complex & Athletics Stadium (Facility E) */}
                <ellipse
                  cx={toSvgX(48)}
                  cy={toSvgY(124)}
                  rx="13"
                  ry="8"
                  fill="rgba(185,28,28,0.25)"
                  stroke="rgba(185,28,28,0.7)"
                  strokeWidth="0.8"
                />

                {/* Cardinal Direction Compass Markers */}
                <text x="90" y="8" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace" textAnchor="middle">N</text>
                <text x="174" y="92" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace" textAnchor="middle">E</text>
                <text x="90" y="177" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace" textAnchor="middle">S</text>
                <text x="6" y="92" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace" textAnchor="middle">W</text>

                {/* District Nodes & Interactive Touch Targets */}
                {MINIMAP_NODES.map((node) => {
                  const cx = toSvgX(node.x);
                  const cy = toSvgY(node.z);
                  const isSelected = selectedDistrict === node.id;

                  return (
                    <g
                      key={`minimap-node-${node.id}`}
                      className="cursor-pointer transition-transform hover:scale-125"
                      onClick={() => selectDistrict(node.id)}
                    >
                      {/* Active Node Pulsing Ring */}
                      {isSelected && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="10"
                          fill="none"
                          stroke={node.color}
                          strokeWidth="1"
                          opacity="0.8"
                          className="animate-ping origin-center"
                        />
                      )}

                      {/* District Circle Marker */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? '6.5' : '5'}
                        fill={isSelected ? node.color : '#0B1628'}
                        stroke={node.color}
                        strokeWidth="1.2"
                      />

                      {/* District Letter Label */}
                      <text
                        x={cx}
                        y={cy + 2.4}
                        fill={isSelected ? '#050A14' : '#FFFFFF'}
                        fontSize="6.5"
                        fontWeight="bold"
                        fontFamily="monospace"
                        textAnchor="middle"
                      >
                        {node.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Currently Focused District Readout */}
            <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-[#94A3B8]">
              <span className="truncate max-w-[120px]">
                {MINIMAP_NODES.find((n) => n.id === selectedDistrict)?.label ?? 'FULL CAMPUS VISTA'}
              </span>
              <span className="text-cyan-400 font-bold">460M</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CampusMinimap;
