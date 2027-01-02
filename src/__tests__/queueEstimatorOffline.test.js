// Feature: Queue Estimator offline tests
// Owner: 2419452

import { describe, it, expect, beforeEach } from "vitest";
import {
  getQueueCacheKey,
  saveQueueEstimate,
  loadQueueEstimate,
} from "../features/queue-estimator/queueEstimateCache.js";

describe("Queue Estimator offline cache", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saves and retrieves a waiting-time estimate", () => {
    saveQueueEstimate("2419452-CampusBites", 18);

    expect(loadQueueEstimate("2419452-CampusBites")).toBe(18);
  });

  it("keeps each vendor estimate separate", () => {
    saveQueueEstimate("2419452-CampusBites", 18);
    saveQueueEstimate("2414362-Ruang-Cafe", 10);

    expect(loadQueueEstimate("2419452-CampusBites")).toBe(18);
    expect(loadQueueEstimate("2414362-Ruang-Cafe")).toBe(10);
  });

  it("returns null when no saved estimate exists", () => {
    expect(loadQueueEstimate("unknown-vendor")).toBeNull();
  });

  it("does not save invalid waiting times", () => {
    saveQueueEstimate("2419452-CampusBites", -5);

    expect(loadQueueEstimate("2419452-CampusBites")).toBeNull();
  });

  it("uses a unique cache key for each vendor", () => {
    expect(getQueueCacheKey("2419452-CampusBites")).not.toBe(
      getQueueCacheKey("2414362-Ruang-Cafe"),
    );
  });
});
