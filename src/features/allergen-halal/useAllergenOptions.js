
import { useEffect, useState } from "react";

// Feature: Allergen and Halal Information · 2414362
export function useAllergenOptions() {
  const [allergens, setAllergens] = useState([]);

  useEffect(() => {
    fetch("/data/allergen-halal.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load allergen options");
        }
        return res.json();
      })
      .then((data) => setAllergens(data.allergens))
      .catch(() => setAllergens([]));
  }, []);

  return allergens;
}

