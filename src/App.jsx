import { useState } from "react";
import { calculateEmi } from "./emi";
import "./App.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function validate({ amount, rate, tenure, unit }) {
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

export default function App() {
  const [form, setForm] = useState({ amount: "", rate: "", tenure: "", unit: "years" });
  const [touched, setTouched] = useState({});

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const months = form.unit === "years" ? Number(form.tenure) * 12 : Number(form.tenure);
  const result = isValid ? calculateEmi(Number(form.amount), Number(form.rate), months) : null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type="number"
        inputMode="decimal"
        value={form[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-invalid={Boolean(touched[name] && errors[name])}
        {...props}
      />
      {touched[name] && errors[name] && <p className="error">{errors[name]}</p>}
    </div>
  );

  return (
    <main className="card">
      <h1>Loan EMI Calculator</h1>

      {field("amount", "Loan amount (₹)", { placeholder: "e.g. 500000", min: 0 })}
      {field("rate", "Interest rate (% per year)", { placeholder: "e.g. 10.5", step: "0.01", min: 0 })}

      <div className="field">
        <label htmlFor="tenure">Tenure</label>
        <div className="row">
          <input
            id="tenure"
            name="tenure"
            type="number"
            inputMode="numeric"
            placeholder="e.g. 5"
            min="0"
            value={form.tenure}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.tenure && errors.tenure)}
          />
          <select name="unit" value={form.unit} onChange={handleChange} aria-label="Tenure unit">
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
        {touched.tenure && errors.tenure && <p className="error">{errors.tenure}</p>}
      </div>

      {result && (
        <section className="result" aria-live="polite">
          <div>
            <span>Monthly EMI</span>
            <strong>{inr.format(result.emi)}</strong>
          </div>
          <div>
            <span>Total interest</span>
            <strong>{inr.format(result.totalInterest)}</strong>
          </div>
          <div>
            <span>Total payment</span>
            <strong>{inr.format(result.totalPayment)}</strong>
          </div>
        </section>
      )}
    </main>
  );
}