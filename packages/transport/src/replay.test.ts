// Signal Archive design: replay tests assert deterministic behavior and explicit failure diagnostics, not just happy-path output.
import { describe, expect, it } from "vitest";
import { replayCassette, ReplayMismatchError } from "./replay";
import type { Cassette } from "../../core/src/index";

const cassette: Cassette = {
  version: 1,
  name: "fixture",
  createdAt: "<volatile-time>",
  entries: [
    {
      sequence: 1,
      direction: "request",
      timestamp: "<volatile-time>",
      message: {
        id: "<volatile-id>",
        method: "tools/list",
        params: { query: "cassetta" },
      },
    },
    {
      sequence: 2,
      direction: "response",
      timestamp: "<volatile-time>",
      message: { id: "<volatile-id>", result: { tools: ["search"] } },
    },
  ],
};

describe("offline replay", () => {
  it("returns the recorded response without starting a process", () => {
    const result = replayCassette(cassette, [
      { id: "new-id", method: "tools/list", params: { query: "cassetta" } },
    ]);
    expect(result.matchedPairs).toBe(1);
    expect(result.responses).toEqual([
      { id: "<volatile-id>", result: { tools: ["search"] } },
    ]);
  });

  it("reports a useful mismatch when request behavior drifts", () => {
    expect(() =>
      replayCassette(cassette, [
        { id: "new-id", method: "tools/call", params: { query: "cassetta" } },
      ])
    ).toThrowError(ReplayMismatchError);
    try {
      replayCassette(cassette, [{ id: "new-id", method: "tools/call" }]);
    } catch (error) {
      expect(error).toMatchObject({
        sequence: 1,
        message: expect.stringContaining("inspect the cassette diff"),
      });
    }
  });

  it("replays request/response pairs with interleaved notifications", () => {
    const notificationCassette: Cassette = {
      ...cassette,
      entries: [
        cassette.entries[0],
        {
          sequence: 2,
          direction: "notification",
          timestamp: "<volatile-time>",
          message: { method: "notifications/progress", params: { value: 1 } },
        },
        { ...cassette.entries[1], sequence: 3 },
      ],
    };

    const result = replayCassette(notificationCassette, [
      { id: "new-id", method: "tools/list", params: { query: "cassetta" } },
    ]);

    expect(result.matchedPairs).toBe(1);
    expect(result.responses).toEqual([
      { id: "<volatile-id>", result: { tools: ["search"] } },
    ]);
  });

  it("rejects a cassette that is not arranged as request/response pairs", () => {
    expect(() =>
      replayCassette({ ...cassette, entries: [cassette.entries[1]] }, [])
    ).toThrow("not a request/response pair");
  });
});
