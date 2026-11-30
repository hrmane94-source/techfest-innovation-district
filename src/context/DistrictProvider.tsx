import { useState, useCallback, useMemo, type ReactNode } from 'react';
import type { DistrictId } from '../types/district';
import { DISTRICT_ORDER, DISTRICT_DATA } from './districtData';
import { DistrictContext } from './districtContextInstance';

const NASA_CYCLE: DistrictId[] = ['nasa-rover', 'nasa-dish', 'nasa-jwst'];
const DEPT_CYCLE: DistrictId[] = ['ai', 'robotics', 'aerospace', 'cyber', 'library'];

export function DistrictProvider({ children }: { children: ReactNode }) {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictId>('overview');
  const [isTourActive, setIsTourActive] = useState(false);

  const selectedDetails = useMemo(() => DISTRICT_DATA[selectedDistrict], [selectedDistrict]);

  const selectDistrict = useCallback((id: DistrictId) => {
    setSelectedDistrict(id);
  }, []);

  const resetToOverview = useCallback(() => {
    setSelectedDistrict('overview');
    setIsTourActive(false);
  }, []);

  // Hover & transition setters kept no-op for context stability so 15+ 3D districts never re-render on pointer hover
  const setHoveredDistrict = useCallback(() => {}, []);
  const setTransitioning = useCallback(() => {}, []);

  const tourStep = useMemo(
    () => DISTRICT_ORDER.indexOf(selectedDistrict),
    [selectedDistrict]
  );

  const nextDistrict = useCallback(() => {
    if (tourStep === -1) {
      const nasaIdx = NASA_CYCLE.indexOf(selectedDistrict);
      if (nasaIdx !== -1) {
        setSelectedDistrict(NASA_CYCLE[(nasaIdx + 1) % NASA_CYCLE.length]);
        return;
      }
      const deptIdx = DEPT_CYCLE.indexOf(selectedDistrict);
      if (deptIdx !== -1) {
        setSelectedDistrict(DEPT_CYCLE[(deptIdx + 1) % DEPT_CYCLE.length]);
        return;
      }
      setSelectedDistrict(DISTRICT_ORDER[1]);
      return;
    }
    const nextIdx = (tourStep + 1) % DISTRICT_ORDER.length;
    setSelectedDistrict(DISTRICT_ORDER[nextIdx]);
  }, [tourStep, selectedDistrict]);

  const prevDistrict = useCallback(() => {
    if (tourStep === -1) {
      const nasaIdx = NASA_CYCLE.indexOf(selectedDistrict);
      if (nasaIdx !== -1) {
        setSelectedDistrict(NASA_CYCLE[(nasaIdx - 1 + NASA_CYCLE.length) % NASA_CYCLE.length]);
        return;
      }
      const deptIdx = DEPT_CYCLE.indexOf(selectedDistrict);
      if (deptIdx !== -1) {
        setSelectedDistrict(DEPT_CYCLE[(deptIdx - 1 + DEPT_CYCLE.length) % DEPT_CYCLE.length]);
        return;
      }
      setSelectedDistrict(DISTRICT_ORDER[DISTRICT_ORDER.length - 1]);
      return;
    }
    const prevIdx = (tourStep - 1 + DISTRICT_ORDER.length) % DISTRICT_ORDER.length;
    setSelectedDistrict(DISTRICT_ORDER[prevIdx]);
  }, [tourStep, selectedDistrict]);

  const toggleTour = useCallback((active?: boolean) => {
    const nextVal = active !== undefined ? active : !isTourActive;
    setIsTourActive(nextVal);
    if (nextVal && selectedDistrict === 'overview') {
      setSelectedDistrict('core');
    }
  }, [isTourActive, selectedDistrict]);

  const value = useMemo(
    () => ({
      selectedDistrict,
      hoveredDistrict: null,
      selectedDetails,
      isTourActive,
      isTransitioning: false,
      tourStep,
      selectDistrict,
      setHoveredDistrict,
      resetToOverview,
      nextDistrict,
      prevDistrict,
      toggleTour,
      setTransitioning,
    }),
    [
      selectedDistrict,
      selectedDetails,
      isTourActive,
      tourStep,
      selectDistrict,
      setHoveredDistrict,
      resetToOverview,
      nextDistrict,
      prevDistrict,
      toggleTour,
      setTransitioning,
    ]
  );

  return <DistrictContext.Provider value={value}>{children}</DistrictContext.Provider>;
}
