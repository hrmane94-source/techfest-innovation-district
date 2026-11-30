import { useState, useEffect } from 'react';
import { useDistrict } from '../../context';
import type { DistrictId } from '../../types/district';

export interface DistrictSelectorDockProps {
  visible?: boolean;
}

export function DistrictSelectorDock({ visible = true }: DistrictSelectorDockProps) {
  const { selectedDistrict, selectDistrict, resetToOverview } = useDistrict();
  const [isCollapsed, setIsCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 || window.innerHeight < 700 : false
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setIsCollapsed(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!visible) return null;

  // Six Master Campus Districts
  const masterDistricts: Array<{ id: DistrictId; code: string; label: string; accent: string }> = [
    { id: 'core', code: 'DIST-A', label: 'Central Innovation District', accent: '#00E5FF' },
    { id: 'academic', code: 'DIST-B', label: 'Academic & Auditorium', accent: '#38BDF8' },
    { id: 'research', code: 'DIST-C', label: 'Advanced Research District', accent: '#00E5FF' },
    { id: 'student-life', code: 'DIST-D', label: 'Student Life & Residence', accent: '#F59E0B' },
    { id: 'knowledge', code: 'DIST-E', label: 'Knowledge & Incubation', accent: '#38BDF8' },
    { id: 'recreation', code: 'DIST-F', label: 'Recreation & Campus Lake', accent: '#10B981' },
  ];

  // Departmental Research Institutes & Library
  const departmentButtons: Array<{ id: DistrictId; code: string; label: string; accent: string }> = [
    { id: 'ai', code: 'SEC-01', label: 'AI & Computation', accent: '#246BFD' },
    { id: 'robotics', code: 'SEC-02', label: 'Robotics & Automation', accent: '#FF7A00' },
    { id: 'aerospace', code: 'SEC-03', label: 'Aerospace & Space', accent: '#00E5FF' },
    { id: 'cyber', code: 'SEC-04', label: 'Cybersecurity', accent: '#246BFD' },
    { id: 'library', code: 'LIB-01', label: 'Central University Library', accent: '#38BDF8' },
  ];

  // NASA Mission Spaceflight Assets
  const nasaButtons: Array<{ id: DistrictId; code: string; label: string; accent: string }> = [
    { id: 'nasa-rover', code: 'NASA-01', label: 'Perseverance Rover Arena', accent: '#FF7A00' },
    { id: 'nasa-dish', code: 'NASA-02', label: '70M DSN Dish Station', accent: '#00E5FF' },
    { id: 'nasa-jwst', code: 'NASA-03', label: 'James Webb Pavilion', accent: '#FFB370' },
  ];

  // M8 Expanded Master Plan Facilities
  const expandedFacilityButtons: Array<{ id: DistrictId; code: string; label: string; accent: string }> = [
    { id: 'convention', code: 'EXPO', label: 'Convention & Expo Centre', accent: '#00E5FF' },
    { id: 'ai-center', code: 'SEC-AI', label: 'Advanced AI Research', accent: '#246BFD' },
    { id: 'startup-quarter', code: 'VENTURE', label: 'Startup Innovation Hub', accent: '#0D9488' },
    { id: 'residential-village', code: 'VILLAGE', label: 'Student Residential Village', accent: '#F59E0B' },
    { id: 'sports-complex', code: 'ATHLETICS', label: 'Sports & Athletics Stadium', accent: '#B91C1C' },
    { id: 'botanical-gardens', code: 'BOTANIC', label: 'Botanical Wetlands & Dome', accent: '#10B981' },
  ];

  return (
    <div
      aria-label="District Switcher Dock"
      className={`pointer-events-auto absolute top-20 xl:top-24 left-3 sm:left-6 xl:left-8 z-30 ${
        selectedDistrict !== 'overview' ? 'hidden sm:flex' : 'flex'
      } flex-col gap-2 w-[calc(100vw-24px)] max-w-[248px] md:max-w-[264px] xl:max-w-xs font-sans animate-in fade-in slide-in-from-left-4 duration-300`}
    >
      <div className="rounded-2xl border border-white/15 bg-[#050A14]/92 backdrop-blur-2xl p-2.5 sm:p-3 shadow-2xl space-y-2 max-h-[calc(100vh-176px)] sm:max-h-[calc(100vh-192px)] overflow-y-auto">
        {/* Header & Overview Switch */}
        <div className="flex items-center justify-between px-1 pb-1.5 border-b border-white/10">
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] hover:text-white font-bold flex items-center gap-1.5 cursor-pointer"
            title={isCollapsed ? 'Expand district selector' : 'Collapse district selector'}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            CAMPUS DISTRICTS
            <span className="text-[9px] text-cyan-400">[{isCollapsed ? '+' : '−'}]</span>
          </button>
          <div className="flex items-center gap-2">
            {selectedDistrict !== 'overview' && (
              <button
                type="button"
                onClick={resetToOverview}
                className="font-mono text-[9px] text-cyan-400 hover:text-white transition-colors cursor-pointer"
              >
                Overview
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="text-[#94A3B8] hover:text-white text-xs px-1 cursor-pointer"
              title={isCollapsed ? 'Expand dock' : 'Collapse dock'}
              aria-label="Toggle district dock"
            >
              {isCollapsed ? '▼' : '▲'}
            </button>
          </div>
        </div>

        {!isCollapsed && (
          <>
        {/* ── 1. SIX MASTER DISTRICTS ── */}
        <div className="space-y-1">
          {masterDistricts.map((btn) => {
            const isActive = selectedDistrict === btn.id;
            return (
              <button
                key={`dock-master-${btn.id}`}
                type="button"
                onClick={() => selectDistrict(btn.id)}
                className={`w-full flex items-center justify-between p-2 rounded-xl transition-all duration-200 cursor-pointer text-left ${
                  isActive
                    ? 'bg-white/12 border shadow-lg'
                    : 'bg-white/5 border border-transparent hover:bg-white/10 text-[#94A3B8]'
                }`}
                style={{
                  borderColor: isActive ? btn.accent : 'transparent',
                  boxShadow: isActive ? `0 0 16px ${btn.accent}35` : 'none',
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: btn.accent,
                      boxShadow: isActive ? `0 0 8px ${btn.accent}` : 'none',
                    }}
                  />
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {btn.code}
                    </span>
                    <span className={`block text-xs font-semibold ${isActive ? 'text-white' : 'text-[#E2E8F0]'}`}>
                      {btn.label}
                    </span>
                  </div>
                </div>

                {isActive && (
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">
                    ACTIVE
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── 1B. M8 EXPANDED MASTER PLAN FACILITIES ── */}
        <div className="pt-1.5 border-t border-white/10">
          <span className="block px-1 pb-1 font-mono text-[9px] uppercase tracking-wider text-cyan-400 font-bold">
            EXPANDED MASTER FACILITIES
          </span>
          <div className="space-y-1">
            {expandedFacilityButtons.map((btn) => {
              const isActive = selectedDistrict === btn.id;
              return (
                <button
                  key={`dock-exp-${btn.id}`}
                  type="button"
                  onClick={() => selectDistrict(btn.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg transition-all duration-200 cursor-pointer text-left ${
                    isActive
                      ? 'bg-white/10 border shadow-md'
                      : 'bg-white/5 border border-transparent hover:bg-white/10 text-[#94A3B8]'
                  }`}
                  style={{
                    borderColor: isActive ? btn.accent : 'transparent',
                    boxShadow: isActive ? `0 0 12px ${btn.accent}25` : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: btn.accent,
                        boxShadow: isActive ? `0 0 6px ${btn.accent}` : 'none',
                      }}
                    />
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-400">
                        {btn.code}
                      </span>
                      <span className={`block text-[11px] font-medium ${isActive ? 'text-white' : 'text-[#E2E8F0]'}`}>
                        {btn.label}
                      </span>
                    </div>
                  </div>

                  {isActive && (
                    <span className="font-mono text-[8px] px-1 py-0.5 rounded bg-white/10 text-cyan-300 font-bold">
                      FOCUSED
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 2. SPECIALIZED RESEARCH INSTITUTES ── */}
        <div className="pt-1.5 border-t border-white/10">
          <span className="block px-1 pb-1 font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">
            RESEARCH CENTRES & LABS
          </span>
          <div className="space-y-1">
            {departmentButtons.map((btn) => {
              const isActive = selectedDistrict === btn.id;
              return (
                <button
                  key={`dock-dept-${btn.id}`}
                  type="button"
                  onClick={() => selectDistrict(btn.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg transition-all duration-200 cursor-pointer text-left ${
                    isActive
                      ? 'bg-white/10 border shadow-md'
                      : 'bg-white/5 border border-transparent hover:bg-white/10 text-[#94A3B8]'
                  }`}
                  style={{
                    borderColor: isActive ? btn.accent : 'transparent',
                    boxShadow: isActive ? `0 0 12px ${btn.accent}25` : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: btn.accent,
                        boxShadow: isActive ? `0 0 6px ${btn.accent}` : 'none',
                      }}
                    />
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-400">
                        {btn.code}
                      </span>
                      <span className={`block text-[11px] font-medium ${isActive ? 'text-white' : 'text-[#E2E8F0]'}`}>
                        {btn.label}
                      </span>
                    </div>
                  </div>

                  {isActive && (
                    <span className="font-mono text-[8px] px-1 py-0.5 rounded bg-white/10 text-cyan-300 font-bold">
                      FOCUSED
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3. NASA MISSION ASSETS SUBGROUP ── */}
        <div className="pt-1.5 border-t border-white/10">
          <span className="block px-1 pb-1 font-mono text-[9px] uppercase tracking-wider text-cyan-400/90 font-bold">
            NASA MISSION ASSETS
          </span>
          <div className="space-y-1">
            {nasaButtons.map((btn) => {
              const isActive = selectedDistrict === btn.id;
              return (
                <button
                  key={`dock-nasa-${btn.id}`}
                  type="button"
                  onClick={() => selectDistrict(btn.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg transition-all duration-200 cursor-pointer text-left ${
                    isActive
                      ? 'bg-white/10 border shadow-md'
                      : 'bg-white/5 border border-transparent hover:bg-white/10 text-[#94A3B8]'
                  }`}
                  style={{
                    borderColor: isActive ? btn.accent : 'transparent',
                    boxShadow: isActive ? `0 0 12px ${btn.accent}25` : 'none',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: btn.accent,
                        boxShadow: isActive ? `0 0 6px ${btn.accent}` : 'none',
                      }}
                    />
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-400">
                        {btn.code}
                      </span>
                      <span className={`block text-[11px] font-medium ${isActive ? 'text-white' : 'text-[#E2E8F0]'}`}>
                        {btn.label}
                      </span>
                    </div>
                  </div>

                  {isActive && (
                    <span className="font-mono text-[8px] px-1 py-0.5 rounded bg-white/10 text-cyan-300 font-bold">
                      FOCUSED
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        </>
        )}
      </div>
    </div>
  );
}

export default DistrictSelectorDock;
