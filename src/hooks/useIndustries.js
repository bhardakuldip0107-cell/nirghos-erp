import { useState, useEffect, useMemo } from 'react';
import { getStoredIndustries, getStoredIndustryCategories } from '../data/industries';

/**
 * React hook that stays live-synchronized with Super Admin category CRUD updates.
 */
export const useIndustries = () => {
  const [industries, setIndustries] = useState(() => getStoredIndustries());

  useEffect(() => {
    const sync = () => setIndustries(getStoredIndustries());
    window.addEventListener('nirghos_industries_updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('nirghos_industries_updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const categories = useMemo(() => getStoredIndustryCategories(industries), [industries]);

  return { industries, categories };
};

export default useIndustries;
