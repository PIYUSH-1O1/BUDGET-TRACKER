import React, { useState } from 'react';
import { Plus, Trash2, ArrowLeft, PieChart, Sparkles, Tag } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';
import { SUGGESTED_SPEND_TAGS, SPEND_CATEGORIES } from '../../utils/defaults';

export default function StepSpends({
  month,
  budgetAmount,
  spends,
  setSpends,
  onBack,
  onFinish,
}) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('needs');

  const totalAllocated = spends.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  const remaining = Number(budgetAmount || 0) - totalAllocated;

  const handleAddSpend = (e) => {
    e.preventDefault();
    if (!name.trim() || !amount) return;

    const newSpend = {
      id: 'sp_' + Date.now(),
      name: name.trim(),
      amount: parseInt(amount, 10),
      type,
    };

    setSpends([...spends, newSpend]);
    setName('');
    setAmount('');
  };

  const handleDelete = (id) => {
    setSpends(spends.filter((s) => s.id !== id));
  };

  const handleUpdateAmount = (id, newAmt) => {
    setSpends(
      spends.map((s) => (s.id === id ? { ...s, amount: newAmt } : s))
    );
  };

  return (
    <div className="step-card fade-in">
      <div className="step-indicator">
        <button type="button" className="btn-back-link" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
        <span className="step-badge">STEP 2 OF 2</span>
      </div>

      <h2 className="step-title">What spends do you have in {month}? 💸</h2>
      <p className="step-description">
        Apne planned kharche aur bachate ek-ek karke add karein (jaise Room Rent, Food, Recharge, etc.).
      </p>

      {/* Live Balance Tracker Bar */}
      <div className="live-mini-tracker">
        <div className="tracker-stat">
          <span className="tracker-label">BUDGET</span>
          <span className="tracker-val">{formatCurrency(budgetAmount)}</span>
        </div>
        <div className="tracker-stat">
          <span className="tracker-label">SPENDS ADDED</span>
          <span className="tracker-val">{formatCurrency(totalAllocated)}</span>
        </div>
        <div className="tracker-stat">
          <span className="tracker-label">LEFTOVER</span>
          <span
            className={`tracker-val ${
              remaining >= 0 ? 'color-positive' : 'color-negative'
            }`}
          >
            {formatCurrency(remaining)}
          </span>
        </div>
      </div>

      {/* Add Spend Input Form */}
      <form onSubmit={handleAddSpend} className="add-spend-form-card">
        <div className="form-row-2col">
          <div className="input-wrap">
            <label className="input-mini-label">EXPENSE / SPEND NAME</label>
            <input
              type="text"
              className="spend-text-input"
              placeholder="e.g. Room Rent, Food..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-wrap">
            <label className="input-mini-label">AMOUNT (₹)</label>
            <input
              type="number"
              className="spend-text-input"
              placeholder="e.g. 4500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Category Type Selector */}
        <div className="category-type-tabs">
          {SPEND_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`type-tab ${type === cat.id ? 'selected' : ''}`}
              style={{
                borderColor: type === cat.id ? cat.color : 'transparent',
                color: type === cat.id ? cat.color : 'var(--text-secondary)',
              }}
              onClick={() => setType(cat.id)}
            >
              <span
                className="dot"
                style={{ background: cat.color }}
              />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="suggestions-chips-row">
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Tag size={12} /> Quick tags:
          </span>
          {SUGGESTED_SPEND_TAGS.slice(0, 5).map((tag) => (
            <button
              key={tag}
              type="button"
              className="suggestion-chip"
              onClick={() => setName(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <button type="submit" className="btn-add-spend">
          <Plus size={18} /> Add Spend
        </button>
      </form>

      {/* List of Added Spends */}
      <div className="spends-list-container">
        <h3 className="section-mini-heading">
          Added Spends ({spends.length})
        </h3>

        {spends.length === 0 ? (
          <div className="empty-spends-placeholder">
            <Sparkles size={24} color="#8b5cf6" style={{ margin: '0 auto 8px' }} />
            <p>No spends added yet.</p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Upar apne kharche add kijiye jaise Rent, Food, Bills, etc.
            </span>
          </div>
        ) : (
          <div className="spends-items-grid">
            {spends.map((item) => (
              <div key={item.id} className="spend-item-card">
                <div className="spend-item-left">
                  <span
                    className="spend-dot"
                    style={{
                      background:
                        item.type === 'needs'
                          ? '#38bdf8'
                          : item.type === 'wants'
                          ? '#f472b6'
                          : '#10b981',
                    }}
                  />
                  <div>
                    <div className="spend-name">{item.name}</div>
                    <span className="spend-type-badge">{item.type}</span>
                  </div>
                </div>

                <div className="spend-item-right">
                  <div className="spend-amount-box">
                    <span>₹</span>
                    <input
                      type="number"
                      value={item.amount}
                      onChange={(e) =>
                        handleUpdateAmount(
                          item.id,
                          parseInt(e.target.value || 0, 10)
                        )
                      }
                      className="spend-inline-input"
                    />
                  </div>
                  <button
                    type="button"
                    className="spend-delete-btn"
                    onClick={() => handleDelete(item.id)}
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Finish & View Presentation */}
      <button
        type="button"
        className={`btn-next ${spends.length > 0 ? 'active' : 'disabled'}`}
        disabled={spends.length === 0}
        onClick={onFinish}
        style={{ marginTop: 24 }}
      >
        <PieChart size={18} />
        <span>Generate Analysis & Charts ✨</span>
      </button>
    </div>
  );
}
