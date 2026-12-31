// Feature: Allergen and Halal Information
// Owner: 2414362

import AllergenHalalDropdown from "./AllergenHalalDropdown.jsx";

function AllergenHalalVendorInfo({ vendorId, item, onEdit, isPending }) {
  return (
    <div className="vendor-food-info">
      <AllergenHalalDropdown vendorId={vendorId} item={item} />

      <div className="vendor-allergens">
        <div className="vendor-allergen-heading">
          <span>Allergens</span>
        </div>

        <div className="menu-badges">
          {item.allergens?.length > 0 ? (
            item.allergens.map((allergen) => (
              <span className="badge badge-allergen" key={allergen}>
                {allergen}
              </span>
            ))
          ) : (
            <span className="no-allergens">No allergen information provided</span>
          )}

          <button
            type="button"
            className="edit-allergen-btn"
            onClick={() => onEdit(item)}
            aria-label={`Edit allergens for ${item.name}`}
          >
            Edit
          </button>
        </div>
        {isPending && (<small className="pending-note">Waiting to send</small>)}
      </div>
    </div>
  );
}

export default AllergenHalalVendorInfo;
