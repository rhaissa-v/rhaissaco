import { describe, expect, it } from "vitest";
import { generateCandidateSlots, isClosedOn } from "../lib/slots";

describe("closed period through March 31, 2027", () => {
  it("offers no slots while the whole window is before April", () => {
    expect(generateCandidateSlots(60, new Date("2026-12-12T12:00:00Z"))).toEqual([]);
    expect(generateCandidateSlots(60, new Date("2027-02-20T12:00:00Z"))).toEqual([]);
  });

  it("treats March 31 as closed and April 1 as open (São Paulo time)", () => {
    expect(isClosedOn(Date.parse("2027-03-31T22:30:00Z"))).toBe(true);
    expect(isClosedOn(Date.parse("2027-04-01T22:30:00Z"))).toBe(false);
  });

  it("reopens with the first slot on Thursday April 1 at 19:30 São Paulo", () => {
    const slots = generateCandidateSlots(60, new Date("2027-03-20T12:00:00Z"));
    expect(slots[0]?.startsAt).toBe("2027-04-01T22:30:00.000Z");
    expect(slots.every((s) => s.startsAt >= "2027-04-01")).toBe(true);
  });
});
