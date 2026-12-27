// Feature: Allergen and Halal Information (live menu data)
// Owner: 2414362
import { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase.js";

function useMenuItems(vendorId) {
  const [result, setResult] = useState({
    vendorId: null,
    items: [],
    error: null,
  });

  useEffect(() => {
    const menuRef = collection(db, "vendors", vendorId, "menu");

    return onSnapshot(
      menuRef,
      (snapshot) =>
        setResult({
          vendorId,
          items: snapshot.docs.map((d) => ({
            id: d.id,
            vendorId,
            ...d.data(),
          })),
          error: null,
        }),
      (err) => setResult({ vendorId, items: [], error: err.message }),
    );
  }, [vendorId]);

  const loading = result.vendorId !== vendorId;
  return {
    items: loading ? [] : result.items,
    error: loading ? null : result.error,
    loading,
  };
}

export default useMenuItems;
