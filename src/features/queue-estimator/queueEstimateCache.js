// Feature: Queue Estimator offline cache
// Owner: 2419452

export function getQueueCacheKey(vendorId) {
  return `queue-estimate-${vendorId}`;
}

export function saveQueueEstimate(vendorId, waitTime) {
  if (!Number.isFinite(waitTime) || waitTime < 0) return;

  localStorage.setItem(getQueueCacheKey(vendorId), JSON.stringify(waitTime));
}

export function loadQueueEstimate(vendorId) {
  try {
    const saved = localStorage.getItem(getQueueCacheKey(vendorId));

    if (saved === null) return null;

    const value = JSON.parse(saved);

    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}
