// Feature: Allergen and Halal Information (Halal Form)
// Owner: 2414362
import { useAllergenOptions } from "./useAllergenOptions";

function AllergenHalalFilter({ selectedAllergens, onChange }) {
  const ALLERGEN_OPTIONS = useAllergenOptions();
  function handleToggle(allergen) {
    const updated = selectedAllergens.includes(allergen)
      ? selectedAllergens.filter((item) => item !== allergen)
      : [...selectedAllergens, allergen];

    onChange(updated);
  }

  function handleClear() {
    onChange([]);
  }

  return (
    <div className="allergen-filter">
      <div className="allergen-filter-heading">
        <span>What to avoid</span>
        {selectedAllergens.length > 0 && (
          <button type="button" onClick={handleClear}>
            Clear selection
          </button>
        )}
      </div>

      <p className="muted">Select allergens to hide matching food items.</p>

      <div className="menu-badges">
        {ALLERGEN_OPTIONS.map((allergen) => {
          const selected = selectedAllergens.includes(allergen);

          return (
            <button
              key={allergen}
              type="button"
              className={`badge allergen-filter-badge ${
                selected ? "allergen-filter-selected" : ""
              }`}
              onClick={() => handleToggle(allergen)}
              aria-pressed={selected}
            >
              {selected && <span>✓ </span>}
              {allergen}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default AllergenHalalFilter;
