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
    fromCache: false,
  });

  useEffect(() => {
    const menuRef = collection(db, "vendors", vendorId, "menu");

    return onSnapshot(
      menuRef,
      { includeMetadataChanges: true },
      (snapshot) =>
        setResult({
          vendorId,
          items: snapshot.docs.map((d) => ({
            id: d.id,
            vendorId,
            ...d.data(),
            pending: d.metadata.hasPendingWrites,
          })),
          error: null,
          fromCache: snapshot.metadata.fromCache,
        }),
      (err) => setResult({ vendorId, items: [], error: err.message, fromCache: false }),
    );
  }, [vendorId]);

  const loading = result.vendorId !== vendorId;
  return {
    items: loading ? [] : result.items,
    error: loading ? null : result.error,
    loading,
    fromCache: loading ? false : result.fromCache
  };
}

export default useMenuItems;
