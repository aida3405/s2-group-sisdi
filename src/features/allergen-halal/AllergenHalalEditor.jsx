// Feature: Allergen and Halal Information
// Owner: 2414362

import { useState } from "react";
import AllergenHalalForm from "./AllergenHalalForm.jsx";
import { updateMenuItemAllergens } from "../../services/vendors.js";

function AllergenHalalEditor({ vendorId, item, onClose }) {
  const [allergens, setAllergens] = useState(
    item.allergens ?? []
);

  const [error, setError] = useState("");

  function handleSave() {
    setError("");

    updateMenuItemAllergens(vendorId, item.id, allergens)
      .catch((err) => {
        console.error("Failed to update allergens:", err);
        setError(err.message || "Failed to save. Please try again.");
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

      {error && <p className="field-error">{error}</p>}

      <div className="editor-actions">
        <button
          type="button"
          className="btn cancel-btn"
          onClick={onClose}
          disabled={saving}
        >
          Cancel
        </button>

        <button
          type="button"
          className="btn"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

export default AllergenHalalEditor;
