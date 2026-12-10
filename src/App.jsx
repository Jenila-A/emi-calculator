import { useState } from "react";
import { calculateEmi } from "./emi";
import { validate } from "./validate";
import "./App.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const initialForm = { amount: "", rate: "", tenure: "", unit: "years" };

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const months = form.unit === "years" ? Number(form.tenure) * 12 : Number(form.tenure);
  const principal = Number(form.amount);
  const result = isValid ? calculateEmi(principal, Number(form.rate), months) : null;

  const principalPct = result ? (principal / result.totalPayment) * 100 : 0;
  const interestPct = 100 - principalPct;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });
  const handleReset = () => {
    setForm(initialForm);
    setTouched({});
  };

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

      <button type="button" className="reset" onClick={handleReset}>
        Reset
      </button>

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

          <div
            className="bar"
            role="img"
            aria-label={`Principal ${principalPct.toFixed(1)} percent, interest ${interestPct.toFixed(1)} percent`}
          >
            <div className="bar-principal" style={{ width: `${principalPct}%` }} />
            <div className="bar-interest" style={{ width: `${interestPct}%` }} />
          </div>
          <div className="legend">
            <span><i className="dot principal" /> Principal {principalPct.toFixed(1)}%</span>
            <span><i className="dot interest" /> Interest {interestPct.toFixed(1)}%</span>
          </div>
        </section>
      )}
    </main>
  );
}