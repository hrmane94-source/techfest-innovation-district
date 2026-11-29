import { useState, useCallback, useMemo, type ReactNode } from 'react';
import type { DistrictId } from '../types/district';
import { DISTRICT_ORDER, DISTRICT_DATA } from './districtData';
import { DistrictContext } from './districtContextInstance';

const NASA_CYCLE: DistrictId[] = ['nasa-rover', 'nasa-dish', 'nasa-jwst'];
const DEPT_CYCLE: DistrictId[] = ['ai', 'robotics', 'aerospace', 'cyber', 'library'];

export function DistrictProvider({ children }: { children: ReactNode }) {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictId>('overview');
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictId | null>(null);
  const [isTourActive, setIsTourActive] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const selectedDetails = useMemo(() => DISTRICT_DATA[selectedDistrict], [selectedDistrict]);

  const selectDistrict = useCallback((id: DistrictId) => {
    setSelectedDistrict(id);
    setIsTransitioning(true);
  }, []);

  const resetToOverview = useCallback(() => {
    setSelectedDistrict('overview');
    setIsTourActive(false);
    setIsTransitioning(true);
  }, []);

  const tourStep = useMemo(
    () => DISTRICT_ORDER.indexOf(selectedDistrict),
    [selectedDistrict]
  );

  const nextDistrict = useCallback(() => {
    if (tourStep === -1) {
      const nasaIdx = NASA_CYCLE.indexOf(selectedDistrict);
      if (nasaIdx !== -1) {
        setSelectedDistrict(NASA_CYCLE[(nasaIdx + 1) % NASA_CYCLE.length]);
        setIsTransitioning(true);
        return;
      }
      const deptIdx = DEPT_CYCLE.indexOf(selectedDistrict);
      if (deptIdx !== -1) {
        setSelectedDistrict(DEPT_CYCLE[(deptIdx + 1) % DEPT_CYCLE.length]);
        setIsTransitioning(true);
        return;
      }
      setSelectedDistrict(DISTRICT_ORDER[1]);
      setIsTransitioning(true);
      return;
    }
    const nextIdx = (tourStep + 1) % DISTRICT_ORDER.length;
    setSelectedDistrict(DISTRICT_ORDER[nextIdx]);
    setIsTransitioning(true);
  }, [tourStep, selectedDistrict]);

  const prevDistrict = useCallback(() => {
    if (tourStep === -1) {
      const nasaIdx = NASA_CYCLE.indexOf(selectedDistrict);
      if (nasaIdx !== -1) {
        setSelectedDistrict(NASA_CYCLE[(nasaIdx - 1 + NASA_CYCLE.length) % NASA_CYCLE.length]);
        setIsTransitioning(true);
        return;
      }
      const deptIdx = DEPT_CYCLE.indexOf(selectedDistrict);
      if (deptIdx !== -1) {
        setSelectedDistrict(DEPT_CYCLE[(deptIdx - 1 + DEPT_CYCLE.length) % DEPT_CYCLE.length]);
        setIsTransitioning(true);
        return;
      }
      setSelectedDistrict(DISTRICT_ORDER[DISTRICT_ORDER.length - 1]);
      setIsTransitioning(true);
      return;
    }
    const prevIdx = (tourStep - 1 + DISTRICT_ORDER.length) % DISTRICT_ORDER.length;
    setSelectedDistrict(DISTRICT_ORDER[prevIdx]);
    setIsTransitioning(true);
  }, [tourStep, selectedDistrict]);

  const toggleTour = useCallback((active?: boolean) => {
    const nextVal = active !== undefined ? active : !isTourActive;
    setIsTourActive(nextVal);
    if (nextVal && selectedDistrict === 'overview') {
      setSelectedDistrict('core');
      setIsTransitioning(true);
    }
  }, [isTourActive, selectedDistrict]);

  const value = useMemo(
    () => ({
      selectedDistrict,
      hoveredDistrict,
      selectedDetails,
      isTourActive,
      isTransitioning,
      tourStep,
      selectDistrict,
      setHoveredDistrict,
      resetToOverview,
      nextDistrict,
      prevDistrict,
      toggleTour,
      setTransitioning: setIsTransitioning,
    }),
    [
      selectedDistrict,
      hoveredDistrict,
      selectedDetails,
      isTourActive,
      isTransitioning,
      tourStep,
      selectDistrict,
      resetToOverview,
      nextDistrict,
      prevDistrict,
      toggleTour,
    ]
  );

  return <DistrictContext.Provider value={value}>{children}</DistrictContext.Provider>;
}
