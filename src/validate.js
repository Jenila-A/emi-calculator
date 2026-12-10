export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const a = Number(amount);
  const r = Number(rate);
  const t = Number(tenure);
  const months = unit === "years" ? t * 12 : t;

  if (amount.trim() === "") errors.amount = "Enter the loan amount.";
  else if (!Number.isFinite(a) || a <= 0) errors.amount = "Amount must be greater than 0.";
  else if (a > 100000000) errors.amount = "Amount can't exceed ₹10,00,00,000.";

  if (rate.trim() === "") errors.rate = "Enter the interest rate.";
  else if (!Number.isFinite(r) || r < 0) errors.rate = "Rate can't be negative.";
  else if (r > 50) errors.rate = "Rate can't exceed 50% per year.";

  if (tenure.trim() === "") errors.tenure = "Enter the tenure.";
  else if (!Number.isFinite(t) || t <= 0) errors.tenure = "Tenure must be greater than 0.";
  else if (!Number.isInteger(months)) errors.tenure = "Tenure must be a whole number of months.";
  else if (months > 360) errors.tenure = "Tenure can't exceed 30 years (360 months).";

  return errors;
}