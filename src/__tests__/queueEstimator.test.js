import { describe, it, expect } from "vitest";
import { estimateWaitTime } from "../features/queue-estimator/queueEstimator";

describe("estimateWaitTime", () => {
  it("returns 0 when there are no active orders", () => {
    expect(estimateWaitTime([], 5)).toBe(0);
  });

  it("calculates waiting time using active orders", () => {
    const orders = [
      { status: "Received" },
      { status: "Preparing" },
      { status: "Ready" },
    ];

    expect(estimateWaitTime(orders, 5)).toBe(15);
  });

  it("ignores collected orders", () => {
    const orders = [{ status: "Received" }, { status: "Collected" }];

    expect(estimateWaitTime(orders, 5)).toBe(5);
  });
});
