import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMonthDisplay } from '../utils/monthManager';

export default function TopMonthBar({
  currentMonthKey,
  onPrevMonth,
  onNextMonth,
  onOpenMonthPicker,
}) {
  const { name } = formatMonthDisplay(currentMonthKey);
  const now = new Date();
  const dayNumber = now.getDate();
  const dayName = now.toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <header className="top-month-bar">
      <button
        type="button"
        className="month-nav-arrow"
        onClick={onPrevMonth}
        title="Previous Month"
      >
        <ChevronLeft size={18} />
      </button>

      <div className="month-selector-center" onClick={onOpenMonthPicker}>
        <h1 className="active-month-title">{name.toUpperCase()}</h1>
      </div>

      <button
        type="button"
        className="month-nav-arrow"
        onClick={onNextMonth}
        title="Next Month"
      >
        <ChevronRight size={18} />
      </button>

      <div className="date-badge-pill">
        <span className="date-badge-num">{dayNumber}</span>
        <span className="date-badge-day">{dayName}</span>
      </div>
    </header>
  );
}
