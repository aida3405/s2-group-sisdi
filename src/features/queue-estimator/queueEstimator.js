// Feature: Queue Estimator
// Owner: 2419452

export function estimateWaitTime(orders, prepMinutes) {
  const activeOrders = orders.filter((order) => order.status !== "Collected");

  return activeOrders.length * prepMinutes;
}
