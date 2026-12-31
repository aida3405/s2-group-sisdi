// Feature: Allergen and Halal Information
// Owner: 2414362

import { useState } from "react";
import AllergenHalalForm from "./AllergenHalalForm.jsx";
import { updateMenuItemAllergens } from "../../services/vendors.js";

function AllergenHalalEditor({ vendorId, item, onClose }) {
  const [allergens, setAllergens] = useState(item.allergens ?? []);

  async function handleSave() {
    try {
      await updateMenuItemAllergens(vendorId, item.id, allergens);

      onClose();
    } catch (err) {
      console.error("Failed to update allergens:", err);
      window.alert(
        `Failed to save allergens: ${err.message || "Please try again."}`,
      );
    }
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
        <button type="button" className="btn cancel-btn" onClick={onClose}>
          Cancel
        </button>

        <button type="button" className="btn" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default AllergenHalalEditor;
