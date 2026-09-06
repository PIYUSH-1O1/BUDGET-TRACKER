import React, { useState } from 'react';
import { formatCurrency } from '../../utils/calculations';

const COLORS = [
  '#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#fb7185',
  '#34d399', '#10b981', '#fbbf24', '#f97316', '#06b6d4'
];

export default function DonutChart({ spends = [], totalBudget = 0 }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const totalSpent = spends.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  if (totalSpent === 0) return null;

  // Calculate SVG arc paths
  const radius = 80;
  const strokeWidth = 26;
  const center = 110;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;

  const slices = spends.map((item, idx) => {
    const percent = (item.amount / totalSpent);
    const strokeDasharray = `${percent * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedPercent * circumference;
    accumulatedPercent += percent;
    const color = COLORS[idx % COLORS.length];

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
    <div className="donut-chart-wrapper">
      <div className="svg-donut-container">
        <svg width="220" height="220" viewBox="0 0 220 220" className="donut-svg">
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth={strokeWidth}
          />
          {/* Segments */}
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
              className="donut-segment"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              transform={`rotate(-90 ${center} ${center})`}
              style={{
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                filter: hoveredIdx === idx ? `drop-shadow(0 0 8px ${slice.color})` : 'none',
              }}
            />
          ))}
        </svg>

        {/* Center Text inside Donut */}
        <div className="donut-center-info">
          {activeItem ? (
            <>
              <span className="donut-center-sub" style={{ color: activeItem.color }}>
                {activeItem.name}
              </span>
              <span className="donut-center-main">
                {formatCurrency(activeItem.amount)}
              </span>
              <span className="donut-center-pct">{activeItem.percent}%</span>
            </>
          ) : (
            <>
              <span className="donut-center-sub">TOTAL SPENT</span>
              <span className="donut-center-main">{formatCurrency(totalSpent)}</span>
              <span className="donut-center-pct">
                {totalBudget > 0 ? `${((totalSpent / totalBudget) * 100).toFixed(0)}% of budget` : ''}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Mini Legend */}
      <div className="donut-legend-grid">
        {slices.map((s, idx) => (
          <div
            key={s.id || idx}
            className={`legend-item ${hoveredIdx === idx ? 'highlight' : ''}`}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <span className="legend-dot" style={{ background: s.color }} />
            <span className="legend-name">{s.name}</span>
            <span className="legend-val">{s.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
