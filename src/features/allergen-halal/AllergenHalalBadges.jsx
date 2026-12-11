// Feature: Allergen and Halal Information (Display badges)
// Owner: 2414362

function AllergenHalalBadges({ item }) {
  return (
    <div className="menu-badges">
      {/* Halal status badge */}
      {item.halal === true && (
        <span className="badge badge-halal">Halal</span>
      )}

      {item.halal === false && (
        <span className="badge badge-not-halal">Not Halal</span>
      )}

      {item.halal == null && (
        <span className="badge badge-unverified">Not Verified</span>
      )}

      {/* Allergen badges */}
      {item.allergens?.map((allergen) => (
        <span className="badge badge-allergen" key={allergen}>
          {allergen}
        </span>
      ))}
    </div>
  );
}

export default AllergenHalalBadges;
