import React from 'react';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { MONTHS } from '../../utils/defaults';

export default function StepMonthBudget({
  selectedMonth,
  setSelectedMonth,
  budgetAmount,
  setBudgetAmount,
  onNext,
}) {
  const handleAmountChange = (e) => {
    const clean = e.target.value.replace(/[^0-9]/g, '');
    setBudgetAmount(clean ? parseInt(clean, 10) : 0);
  };

  const isValid = Number(budgetAmount) > 0;

  return (
    <div className="step-card fade-in">
      <div className="step-indicator">
        <span className="step-badge">STEP 1 OF 2</span>
      </div>

      <h2 className="step-title">Let's set up your monthly budget 🎯</h2>
      <p className="step-description">
        Sabse pehle batayein ki kis month ka plan kar rahe hain aur total kitna budget ya salary in-hand hai.
      </p>

      {/* Month Selector */}
      <div className="form-group-modern">
        <label className="input-label-modern">
          <Calendar size={14} color="#8b5cf6" /> SELECT MONTH
        </label>
        <div className="month-pill-grid">
          {MONTHS.map((m) => (
            <button
              key={m}
              type="button"
              className={`month-pill ${selectedMonth === m ? 'active' : ''}`}
              onClick={() => setSelectedMonth(m)}
            >
              {m.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      {/* Salary/Budget Input */}
      <div className="form-group-modern" style={{ marginTop: 24 }}>
        <label className="input-label-modern">
          <Sparkles size={14} color="#10b981" /> TOTAL BUDGET FOR {selectedMonth.toUpperCase()}
        </label>
        <div className="big-currency-input-box">
          <span className="big-currency-symbol">₹</span>
          <input
            type="text"
            className="big-currency-input"
            value={budgetAmount ? budgetAmount.toLocaleString('en-IN') : ''}
            onChange={handleAmountChange}
            placeholder="13,400"
            autoFocus
          />
        </div>
        <div className="quick-amount-hints">
          {[10000, 13400, 25000, 50000, 75000].map((amt) => (
            <button
              key={amt}
              type="button"
              className="hint-pill"
              onClick={() => setBudgetAmount(amt)}
            >
              ₹{amt.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <button
        type="button"
        className={`btn-next ${isValid ? 'active' : 'disabled'}`}
        disabled={!isValid}
        onClick={onNext}
      >
        <span>Add Spends & Expenses</span>
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
