// Feature: Allergen and Halal Information (hooks)
// Owner: 2414362
import { useState, useEffect } from 'react';

function useAllergenFilter() {
  const [selectedAllergens, setSelectedAllergens] = useState(() => {
    try {
      const saved = localStorage.getItem('selectedAllergens');
      const parsed = saved ? JSON.parse(saved) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'selectedAllergens',
        JSON.stringify(selectedAllergens),
      );
    } catch (error) {
      console.error('Failed to save allergen preferences:', error);
    }
  }, [selectedAllergens]);

  function filterMenuItems(items) {
    return items.filter(
      (item) =>
        !item.allergens?.some((allergen) =>
          selectedAllergens.includes(allergen),
        ),
    );
  }

  return {
    selectedAllergens,
    setSelectedAllergens,
    filterMenuItems,
  };
}

export default useAllergenFilter;
