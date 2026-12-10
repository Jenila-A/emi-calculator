# Loan EMI Calculator

A small loan EMI calculator built with React and Vite.

**Live demo:** https://emi-calculator-roan.vercel.app/

![EMI calculator screenshot](docs/screenshot.jpg)

## Features

- Inputs: loan amount, annual interest rate, tenure (in years or months)
- Output: monthly EMI, total interest and total payment
- Input validation with clear error messages
- Handles the 0% interest case
- Amounts formatted in Indian rupees (₹, en-IN grouping)
- Responsive layout
- Principal vs interest breakdown bar
- Reset button

## How it works

The calculation is in `src/emi.js`, separate from the UI so it is easy to test.

- `r` = annual rate ÷ 12 ÷ 100 (monthly rate)
- `n` = tenure in months
- `EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)`
- Total payment = EMI × n
- Total interest = total payment − P
- If the rate is 0, then `EMI = P ÷ n` (avoids division by zero)

## Validation rules

- Amount: required, greater than 0, up to ₹10,00,00,000
- Rate: required, 0 to 50% per year
- Tenure: required, greater than 0, a whole number of months, up to 30 years

Errors appear after a field is touched, and results show only when all inputs are valid.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Run tests

```bash
npm test
```

Tests (Vitest) cover a normal loan, the 0% case, total payment consistency and a higher rate giving a higher EMI.

## Project structure

```
src/
  emi.js            calculation function
  emi.test.js       unit tests
  App.jsx           form, validation and results
  App.css           styling
  validate.js       input validation rules
  validate.test.js  validation tests
```