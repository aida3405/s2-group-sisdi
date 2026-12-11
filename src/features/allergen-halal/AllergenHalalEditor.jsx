// Feature: Allergen and Halal Information
// Owner: 2414362

import { useState } from "react";
import AllergenHalalForm from "./AllergenHalalForm.jsx";
import { updateMenuItemAllergens } from "../../services/vendors.js";

function AllergenHalalEditor({ vendorId, item, onClose }) {
  const [allergenInfo, setAllergenInfo] = useState({
    halal: item.halal ?? null,
    allergens: item.allergens ?? [],
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      await updateMenuItemAllergens(vendorId, item.id, allergenInfo.allergens);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="allergen-editor">
      <h3>Edit Allergens: {item.name}</h3>

      <AllergenHalalForm
        initialValue={allergenInfo}
        onChange={setAllergenInfo}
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
