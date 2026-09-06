import React from 'react';
import { X, Calendar, CheckCircle2 } from 'lucide-react';
import { MONTH_NAMES, formatCurrency } from '../utils/monthManager';

export default function MonthPickerDrawer({
  isOpen,
  onClose,
  currentMonthKey,
  allMonthsData = {},
  onSelectMonth,
}) {
  if (!isOpen) return null;

  const [currentYearStr] = currentMonthKey.split('-');
  const year = parseInt(currentYearStr, 10);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-handle" />

        <div className="drawer-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Calendar size={18} color="#10b981" />
            <h2 className="drawer-title">Select Month ({year})</h2>
          </div>
          <button type="button" className="drawer-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="months-grid-selector">
          {MONTH_NAMES.map((mName, idx) => {
            const mKey = `${year}-${String(idx + 1).padStart(2, '0')}`;
            const isSelected = mKey === currentMonthKey;
            const mData = allMonthsData[mKey];
            const hasBudget = mData && mData.budget > 0;

            return (
              <div
                key={mKey}
                className={`month-choice-card ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onSelectMonth(mKey);
                  onClose();
                }}
              >
                <div className="choice-month-title">{mName}</div>
                <div className="choice-month-sub">
                  {hasBudget ? (
                    <span className="choice-budget-tag">
                      <CheckCircle2 size={11} color="#10b981" />
                      {formatCurrency(mData.budget)}
                    </span>
                  ) : (
                    <span className="choice-empty-tag">No Budget</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
