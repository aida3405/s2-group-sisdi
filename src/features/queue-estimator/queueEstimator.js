// 2419452
// Queue Estimator feature

export function estimateWaitTime(openOrders, prepMinutes) {
  return openOrders * prepMinutes;
}
