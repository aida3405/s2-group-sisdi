// Feature: Allergen and Halal Information
// Owner: 2414362

import { useState } from "react";

export const ALLERGEN_OPTIONS = [
  "Gluten",
  "Milk",
  "Eggs",
  "Peanuts",
  "Almonds, Cashews, etc.",
  "Soy",
  "Fish",
  "Prawns & Shrimp",
  "Crab & Lobster",
  "Squid, Clams & Oysters",
  "Sesame",
  "Mustard",
  "Celery",
  "Sulphites",
];

function AllergenHalalForm({ onChange, initialValue, showHalal = true }) {
  const [halal, setHalal] = useState(
    initialValue?.halal == null ? "" : String(initialValue.halal),
  );

  const [allergens, setAllergens] = useState(initialValue?.allergens ?? []);

  const handleHalalChange = (value) => {
    setHalal(value);

    onChange({
      halal: value === "" ? null : value === "true",
      allergens,
    });
  };

  const handleAllergenChange = (allergen) => {
    const updated = allergens.includes(allergen)
      ? allergens.filter((item) => item !== allergen)
      : [...allergens, allergen];

    setAllergens(updated);

    onChange({
      halal: halal === "" ? null : halal === "true",
      allergens: updated,
    });
  };

  return (
    <div className="allergen-form">
      {showHalal && (
        <>
          <label htmlFor="halal-status">Halal status</label>

          <select
            id="halal-status"
            value={halal}
            onChange={(e) => handleHalalChange(e.target.value)}
          >
            <option value="">Not verified</option>
            <option value="true">Halal</option>
            <option value="false">Not halal</option>
          </select>
        </>
      )}

      <fieldset>
        <legend>Allergens</legend>

        {ALLERGEN_OPTIONS.map((allergen) => (
          <label key={allergen}>
            <input
              type="checkbox"
              checked={allergens.includes(allergen)}
              onChange={() => handleAllergenChange(allergen)}
            />
            {allergen}
          </label>
        ))}
      </fieldset>
    </div>
  );
}

export default AllergenHalalForm;
