import React, { useState } from 'react';
import { formatMonthDisplay } from '../utils/monthManager';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function SetupMonthModal({
  monthKey,
  onSaveBudget,
}) {
  const [budgetVal, setBudgetVal] = useState('');
  const { name, year } = formatMonthDisplay(monthKey);

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = budgetVal.replace(/[^0-9]/g, '');
    if (clean && parseInt(clean, 10) > 0) {
      onSaveBudget(parseInt(clean, 10));
    }
  };

  return (
    <div className="setup-month-card">
      <div className="setup-badge-pill">
        <Sparkles size={13} color="#10b981" /> {name.toUpperCase()} {year}
      </div>

      <h2 className="setup-main-title">Set your monthly budget</h2>
      <p className="setup-desc">
        {name} ke liye apna in-hand income ya budget enter kijiye taaki aap kharche track kar sakein.
      </p>

      <form onSubmit={handleSubmit} className="setup-form">
        <div className="setup-big-input-wrap">
          <span className="setup-currency-symbol">₹</span>
          <input
            type="text"
            className="setup-big-input"
            placeholder="0"
            value={budgetVal ? parseInt(budgetVal.replace(/[^0-9]/g, ''), 10).toLocaleString('en-IN') : ''}
            onChange={(e) => setBudgetVal(e.target.value.replace(/[^0-9]/g, ''))}
            autoFocus
          />
        </div>

        <button
          type="submit"
          className={`setup-submit-btn ${budgetVal ? 'active' : 'disabled'}`}
          disabled={!budgetVal}
        >
          <span>Start Tracking {name}</span>
          <ArrowRight size={18} />
        </button>
      </form>
    </div>
  );
}
