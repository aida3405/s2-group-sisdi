// Feature: Allergen and Halal Information (Halal Choice)
// Owner: 2414362

import { useState } from "react";
import { updateMenuItemHalal } from "../../services/vendors.js";

function AllergenHalalDropdown({ vendorId, item }) {
  const [error, setError] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    const halal = value === "" ? null : value === "true";

    setError("");

    updateMenuItemHalal(vendorId, item.id, halal).catch((err) => {
      console.error("Failed to update halal status:", err);
      setError(err.code || "Failed to save.");
    });
  }

  return (
    <div className="halal-dropdown">
      <select
        value={item.halal == null ? "" : String(item.halal)}
        onChange={handleChange}
        className={`halal-select ${
          item.halal === true
            ? "halal-verified"
            : item.halal === false
              ? "halal-not-halal"
              : "halal-unverified"
        }`}
        aria-label={`Halal status for ${item.name}`}
      >
        <option value="">Not Verified</option>
        <option value="true">Halal</option>
        <option value="false">Not Halal</option>
      </select>

      <span className="halal-arrow"></span>
    </div>
  );
}

export default AllergenHalalDropdown;
