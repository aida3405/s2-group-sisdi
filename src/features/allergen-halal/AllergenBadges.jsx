// Feature: Allergen and Halal Information
// Owner: 2414362

function AllergenBadges({ item }) {
  return (
    <div className="menu-badges">
      {/* Halal status badge */}
      {item.halal && <span className="badge badge-halal">Halal</span>}

      {/* Allergen badges */}
      {item.allergens?.map((allergen) => (
        <span className="badge badge-allergen" key={allergen}>
          {allergen}
        </span>
      ))}
    </div>
  );
}

export default AllergenBadges;
