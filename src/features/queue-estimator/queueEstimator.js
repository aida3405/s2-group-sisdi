// 2419452
// Queue Estimator feature

export function estimateWaitTime(orders, prepMinutes) {
  const activeOrders = orders.filter((order) => order.status !== "Collected");

  return activeOrders.length * prepMinutes;
}
