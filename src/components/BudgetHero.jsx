import React, { useState } from 'react';
import { formatCurrency } from '../utils/monthManager';
import { Edit2, Check } from 'lucide-react';

export default function BudgetHero({
  budget,
  spends = [],
  onUpdateBudget,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editVal, setEditVal] = useState(budget.toString());

  const totalSpent = spends.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  const remaining = budget - totalSpent;
  const spentPct = budget > 0 ? (totalSpent / budget) * 100 : 0;
  const remainingPct = budget > 0 ? (remaining / budget) * 100 : 0;

  const handleSave = (e) => {
    e.preventDefault();
    const clean = editVal.replace(/[^0-9]/g, '');
    onUpdateBudget(clean ? parseInt(clean, 10) : 0);
    setIsEditing(false);
  };

  return (
    <section className="budget-hero-section">
      <div className="budget-top-label-row">
        <span className="budget-top-label">
          TOTAL MONTHLY BUDGET <span className="green-status-dot"></span>
        </span>
        <button
          type="button"
          className="btn-edit-budget-mini"
          onClick={() => {
            setEditVal(budget.toString());
            setIsEditing(!isEditing);
          }}
        >
          {isEditing ? <Check size={14} color="#10b981" /> : <Edit2 size={13} />}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="inline-budget-edit-form">
          <span className="inline-currency-symbol">₹</span>
          <input
            type="text"
            className="inline-budget-input"
            value={editVal}
            onChange={(e) => setEditVal(e.target.value.replace(/[^0-9]/g, ''))}
            autoFocus
          />
          <button type="submit" className="inline-save-btn">Save</button>
        </form>
      ) : (
        <div className="hero-budget-amount" onClick={() => setIsEditing(true)}>
          {formatCurrency(budget)}
        </div>
      )}

      <div className="remaining-balance-block">
        <span className="remaining-label">REMAINING BALANCE</span>
        <div
          className={`remaining-amount ${
            remaining >= 0 ? 'emerald-glow' : 'rose-glow'
          }`}
        >
          {formatCurrency(remaining)}
        </div>
        <span className="remaining-subtext">
          {remaining >= 0
            ? `${remainingPct.toFixed(0)}% of budget left`
            : `${formatCurrency(Math.abs(remaining))} over budget`}
        </span>
      </div>

      {/* Spending Breakdown Pill Bar */}
      <div className="spending-breakdown-card">
        <div className="breakdown-header-row">
          <span className="breakdown-title">SPENDING BREAKDOWN</span>
          <span className="breakdown-pct">{spentPct.toFixed(0)}% SPENT</span>
        </div>
        <div className="breakdown-pill-track">
          <div
            className="breakdown-pill-fill"
            style={{
              width: `${Math.min(100, spentPct)}%`,
              background:
                spentPct > 100
                  ? 'linear-gradient(90deg, #f43f5e, #fb7185)'
                  : 'linear-gradient(90deg, #ffffff, #cbd5e1)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
