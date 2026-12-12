import { describe, it, expect } from "vitest";
import { estimateWaitTime } from "../features/queue-estimator/queueEstimator";

describe("estimateWaitTime", () => {
  it("returns 0 when there are no orders", () => {
    expect(estimateWaitTime(0, 5)).toBe(0);
  });

  it("calculates total waiting time correctly", () => {
    expect(estimateWaitTime(3, 5)).toBe(15);
  });

  it("works with different preparation times", () => {
    expect(estimateWaitTime(4, 10)).toBe(40);
  });
});
