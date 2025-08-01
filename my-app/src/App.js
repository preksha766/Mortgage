import React, { useState } from "react";
import "./App.css";

function App() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [monthlyPayment, setMonthlyPayment] = useState(null);

  const calculateMortgage = (e) => {
    e.preventDefault();
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseInt(years) * 12;

    if (P && r && n) {
      const payment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setMonthlyPayment(payment.toFixed(2));
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Mortgage & Loan Planner</h1>
      </header>

      <section className="loan-types">
        <h2>Types of Loans</h2>
        <div className="loan-cards">
          <div className="loan-card">
            <h3>Home Loan</h3>
            <p>For buying or building your dream house with flexible interest rates.</p>
          </div>
          <div className="loan-card">
            <h3>Car Loan</h3>
            <p>Finance your car purchase with easy monthly installments.</p>
          </div>
          <div className="loan-card">
            <h3>Personal Loan</h3>
            <p>Get quick cash for personal needs without heavy paperwork.</p>
          </div>
        </div>
      </section>

      <main className="main">
        <div className="calculator">
          <h2>Mortgage Calculator</h2>
          <form onSubmit={calculateMortgage} className="form">
            <label>
              Loan Amount:
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                required
              />
            </label>

            <label>
              Interest Rate (%):
              <input
                type="number"
                step="0.01"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                required
              />
            </label>

            <label>
              Term (Years):
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                required
              />
            </label>

            <button type="submit">Calculate</button>
          </form>

          {monthlyPayment && (
            <div className="results">
              <h3>Estimated Monthly Payment</h3>
              <p>₹{monthlyPayment}</p>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>© 2025 Loan Planner. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
