import React, { useState } from 'react';
import { X, PieChart, Flame, ArrowUpRight } from 'lucide-react';
import { formatCurrency, getDaysLeftInGivenMonth, formatMonthDisplay, CATEGORY_TAGS } from '../utils/monthManager';

const DONUT_COLORS = [
  '#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#fb7185',
  '#34d399', '#10b981', '#fbbf24', '#f97316', '#06b6d4'
];

export default function AnalyticsModal({
  isOpen,
  onClose,
  monthKey,
  budget = 0,
  spends = [],
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!isOpen) return null;

  const { name } = formatMonthDisplay(monthKey);
  const totalSpent = spends.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  const remaining = budget - totalSpent;
  const daysLeft = getDaysLeftInGivenMonth(monthKey);
  const safeDaily = remaining > 0 && daysLeft > 0 ? Math.floor(remaining / daysLeft) : 0;

  // SVG Donut calculation
  const radius = 70;
  const strokeWidth = 22;
  const center = 100;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;
  const slices = spends.map((item, idx) => {
    const percent = totalSpent > 0 ? (item.amount / totalSpent) : 0;
    const strokeDasharray = `${percent * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedPercent * circumference;
    accumulatedPercent += percent;
    const color = DONUT_COLORS[idx % DONUT_COLORS.length];

    return {
      ...item,
      percent: (percent * 100).toFixed(1),
      color,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  const activeItem = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-handle" />

        <div className="drawer-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PieChart size={20} color="#10b981" />
            <h2 className="drawer-title">{name} Analytics</h2>
          </div>
          <button type="button" className="drawer-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Daily Safe Allowance */}
        {daysLeft > 0 && remaining > 0 && (
          <div className="daily-safe-pill-card">
            <div className="daily-safe-left">
              <Flame size={18} color="#06b6d4" />
              <div>
                <div className="daily-safe-title">Safe Daily Spend</div>
                <div className="daily-safe-desc">{daysLeft} days remaining in {name}</div>
              </div>
            </div>
            <div className="daily-safe-amt">{formatCurrency(safeDaily)}/day</div>
          </div>
        )}

        {/* Donut Chart */}
        {totalSpent > 0 ? (
          <div className="analytics-donut-section">
            <div className="svg-donut-box">
              <svg width="200" height="200" viewBox="0 0 200 200">
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="transparent"
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth={strokeWidth}
                />
                {slices.map((slice, idx) => (
                  <circle
                    key={slice.id || idx}
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="transparent"
                    stroke={slice.color}
                    strokeWidth={hoveredIdx === idx ? strokeWidth + 4 : strokeWidth}
                    strokeDasharray={slice.strokeDasharray}
                    strokeDashoffset={slice.strokeDashoffset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${center} ${center})`}
                    style={{
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      filter: hoveredIdx === idx ? `drop-shadow(0 0 6px ${slice.color})` : 'none',
                    }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  />
                ))}
              </svg>

              <div className="donut-center-data">
                {activeItem ? (
                  <>
                    <span className="donut-tag-small" style={{ color: activeItem.color }}>
                      {activeItem.name}
                    </span>
                    <span className="donut-main-num">
                      {formatCurrency(activeItem.amount)}
                    </span>
                    <span className="donut-pct-small">{activeItem.percent}%</span>
                  </>
                ) : (
                  <>
                    <span className="donut-tag-small">TOTAL SPENT</span>
                    <span className="donut-main-num">{formatCurrency(totalSpent)}</span>
                    <span className="donut-pct-small">
                      {budget > 0 ? `${((totalSpent / budget) * 100).toFixed(0)}% of budget` : ''}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Category Split Pills */}
            <div className="category-tags-summary-grid">
              {CATEGORY_TAGS.map((tag) => {
                const catTotal = spends
                  .filter((s) => s.category === tag.id)
                  .reduce((sum, s) => sum + Number(s.amount || 0), 0);
                if (catTotal === 0) return null;

                return (
                  <div key={tag.id} className="cat-summary-chip">
                    <span className="cat-dot" style={{ background: tag.color }} />
                    <span className="cat-chip-name">{tag.label}</span>
                    <span className="cat-chip-amt">{formatCurrency(catTotal)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="analytics-empty-state">
            No spends added yet for this month.
          </div>
        )}
      </div>
    </div>
  );
}
