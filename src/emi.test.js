import { describe, it, expect } from "vitest";
import { calculateEmi } from "./emi";

describe("calculateEmi", () => {
  it("calculates EMI and interest for a normal loan", () => {
    const { emi, totalInterest, totalPayment } = calculateEmi(100000, 12, 12);
    expect(emi).toBeCloseTo(8884.88, 2);
    expect(totalInterest).toBeCloseTo(6618.55, 2);
    expect(totalPayment).toBeCloseTo(106618.55, 2);
  });

  it("handles 0% interest", () => {
    const { emi, totalInterest } = calculateEmi(100000, 0, 12);
    expect(emi).toBeCloseTo(8333.33, 2);
    expect(totalInterest).toBe(0);
  });

  it("total payment equals EMI times months", () => {
    const { emi, totalPayment } = calculateEmi(500000, 10.5, 60);
    expect(totalPayment).toBeCloseTo(emi * 60, 5);
  });

  it("a higher rate gives a higher EMI", () => {
    const low = calculateEmi(200000, 8, 24).emi;
    const high = calculateEmi(200000, 14, 24).emi;
    expect(high).toBeGreaterThan(low);
  });
});