// Feature: Queue Estimator offline cache
// Owner: 2419452

import { useEffect, useState } from "react";
import { useOnlineStatus } from "../../hooks/useOnlineStatus.js";
import { loadQueueEstimate, saveQueueEstimate } from "./queueEstimateCache.js";

export function useQueueEstimate(vendorId, orders, prepMinutes, ordersReady) {
  const isOnline = useOnlineStatus();

  const [savedEstimate, setSavedEstimate] = useState(null);

  useEffect(() => {
    setSavedEstimate(loadQueueEstimate(vendorId));
  }, [vendorId]);

  const liveEstimate =
    ordersReady &&
    isOnline &&
    Number.isInteger(orders) &&
    orders >= 0 &&
    Number.isFinite(prepMinutes) &&
    prepMinutes >= 0
      ? orders * prepMinutes
      : null;

  useEffect(() => {
    if (liveEstimate === null) return;

    try {
      saveQueueEstimate(vendorId, liveEstimate);
      setSavedEstimate(liveEstimate);
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [liveEstimate, vendorId]);

  return {
    waitTime: isOnline ? liveEstimate : savedEstimate,
    isOffline: !isOnline,
  };
}
