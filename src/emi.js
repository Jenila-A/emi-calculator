export function calculateEmi(principal, annualRate, tenureMonths) {
  const n = tenureMonths;
  const r = annualRate / 12 / 100; // monthly interest rate

  let emi;
  if (r === 0) {
    emi = principal / n; // 0% interest: just split evenly
  } else {
    const factor = Math.pow(1 + r, n);
    emi = (principal * r * factor) / (factor - 1);
  }

  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  return { emi, totalInterest, totalPayment };
}

