import { describe, it, expect } from "vitest";
import { validate } from "./validate";

const valid = { amount: "100000", rate: "12", tenure: "12", unit: "months" };

describe("validate", () => {
  it("accepts valid input", () => {
    expect(validate(valid)).toEqual({});
  });

  it("flags empty fields", () => {
    const errors = validate({ amount: "", rate: "", tenure: "", unit: "years" });
    expect(errors).toHaveProperty("amount");
    expect(errors).toHaveProperty("rate");
    expect(errors).toHaveProperty("tenure");
  });

  it("rejects a negative rate but accepts 0%", () => {
    expect(validate({ ...valid, rate: "-5" })).toHaveProperty("rate");
    expect(validate({ ...valid, rate: "0" })).not.toHaveProperty("rate");
  });

  it("rejects a rate above 50%", () => {
    expect(validate({ ...valid, rate: "51" })).toHaveProperty("rate");
  });

  it("limits tenure to 30 years", () => {
    expect(validate({ ...valid, tenure: "30", unit: "years" })).toEqual({});
    expect(validate({ ...valid, tenure: "31", unit: "years" })).toHaveProperty("tenure");
  });

  it("requires a whole number of months", () => {
    expect(validate({ ...valid, tenure: "2.5", unit: "months" })).toHaveProperty("tenure");
    expect(validate({ ...valid, tenure: "0.5", unit: "years" })).toEqual({});
  });
});