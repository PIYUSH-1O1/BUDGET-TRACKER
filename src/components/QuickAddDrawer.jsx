import React, { useState, useEffect } from 'react';
import { X, Check, Plus, Tag } from 'lucide-react';
import { CATEGORY_TAGS } from '../utils/monthManager';

const QUICK_SUGGESTIONS = [
  { name: 'Dining Out', category: 'LEISURE' },
  { name: 'Groceries', category: 'ESSENTIALS' },
  { name: 'Transport / Fuel', category: 'COMMUTE' },
  { name: 'Subscriptions', category: 'RECURRING' },
  { name: 'Room Rent', category: 'ESSENTIALS' },
  { name: 'SIP / Mutual Fund', category: 'SAVINGS' },
  { name: 'Shopping', category: 'LEISURE' },
];

export default function QuickAddDrawer({
  isOpen,
  onClose,
  onSaveSpend,
  editingSpend = null,
}) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('ESSENTIALS');

  useEffect(() => {
    if (editingSpend) {
      setName(editingSpend.name || '');
      setAmount(editingSpend.amount ? editingSpend.amount.toString() : '');
      setCategory(editingSpend.category || 'ESSENTIALS');
    } else {
      setName('');
      setAmount('');
      setCategory('ESSENTIALS');
    }
  }, [editingSpend, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !amount) return;

    onSaveSpend({
      id: editingSpend ? editingSpend.id : 'sp_' + Date.now(),
      name: name.trim(),
      amount: parseInt(amount, 10),
      category,
    });

    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-handle" />

        <div className="drawer-header-row">
          <h2 className="drawer-title">
            {editingSpend ? 'Edit Spend' : 'Add New Spend'}
          </h2>
          <button type="button" className="drawer-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="drawer-form">
          <div className="drawer-form-group">
            <label className="drawer-field-label">SPEND NAME</label>
            <input
              type="text"
              className="drawer-input"
              placeholder="e.g. Dining Out, Groceries..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              required
            />
          </div>

          {/* Quick Suggestions */}
          <div className="drawer-suggestions-row">
            {QUICK_SUGGESTIONS.map((sug) => (
              <button
                key={sug.name}
                type="button"
                className="drawer-sug-chip"
                onClick={() => {
                  setName(sug.name);
                  setCategory(sug.category);
                }}
              >
                {sug.name}
              </button>
            ))}
          </div>

          <div className="drawer-form-group">
            <label className="drawer-field-label">AMOUNT (₹)</label>
            <div className="drawer-currency-input-wrap">
              <span className="drawer-currency-prefix">₹</span>
              <input
                type="number"
                className="drawer-input with-prefix"
                placeholder="2150"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="drawer-form-group">
            <label className="drawer-field-label">CATEGORY TAG</label>
            <div className="drawer-tags-grid">
              {CATEGORY_TAGS.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  className={`drawer-tag-pill ${category === tag.id ? 'active' : ''}`}
                  onClick={() => setCategory(tag.id)}
                >
                  <span className="tag-indicator-dot" style={{ background: tag.color }} />
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="drawer-submit-btn">
            {editingSpend ? <Check size={18} /> : <Plus size={18} />}
            <span>{editingSpend ? 'Update Spend' : 'Save Spend'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
