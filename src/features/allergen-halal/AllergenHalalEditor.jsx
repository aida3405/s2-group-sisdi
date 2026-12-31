// Feature: Allergen and Halal Information
// Owner: 2414362

import { useState } from "react";
import AllergenHalalForm from "./AllergenHalalForm.jsx";
import { updateMenuItemAllergens } from "../../services/vendors.js";


function AllergenHalalEditor({ vendorId, item, onClose }) {
  const [allergens, setAllergens] = useState(
    item.allergens ?? []
);

  function handleSave() {
    updateMenuItemAllergens(vendorId, item.id, allergens)
      .catch((err) => {
        console.error("Failed to update allergens:", err);
        window.alert(
          `Failed to save allergens: ${err.message || "Please try again."}`
        );
      });

      onClose();
  }

  return (
    <div className="allergen-editor">
      <h3>Edit Allergens: {item.name}</h3>

      <AllergenHalalForm
        initialValue={{ allergens }}
        onChange={(value) => setAllergens(value.allergens)}
        showHalal={false}
      />

      <div className="editor-actions">
        <button
          type="button"
          className="btn cancel-btn"
          onClick={onClose}
        >
          Cancel
        </button>

        <button
          type="button"
          className="btn"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default AllergenHalalEditor;
