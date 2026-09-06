import React from 'react';
import { formatCurrency } from '../utils/monthManager';
import {
  Utensils,
  ShoppingCart,
  Car,
  Bell,
  TrendingUp,
  Tag,
  Trash2,
  Plus
} from 'lucide-react';

const ICON_MAP = {
  Utensils,
  ShoppingCart,
  Car,
  Bell,
  TrendingUp,
};

export default function BentoGrid({
  spends = [],
  budget = 0,
  onEditSpend,
  onDeleteSpend,
  onOpenQuickAdd,
}) {
  const getIcon = (category) => {
    switch (category) {
      case 'LEISURE':
        return <Utensils size={16} />;
      case 'ESSENTIALS':
        return <ShoppingCart size={16} />;
      case 'COMMUTE':
        return <Car size={16} />;
      case 'RECURRING':
        return <Bell size={16} />;
      case 'SAVINGS':
        return <TrendingUp size={16} />;
      default:
        return <Tag size={16} />;
    }
  };

  if (spends.length === 0) {
    return (
      <div className="bento-empty-state" onClick={onOpenQuickAdd}>
        <div className="bento-empty-icon-circle">
          <Plus size={22} color="#10b981" />
        </div>
        <div className="bento-empty-title">No Spends Added Yet</div>
        <div className="bento-empty-subtitle">
          Tap here or the + button below to record your first expense
        </div>
      </div>
    );
  }

  return (
    <div className="bento-grid-container">
      {spends.map((item) => {
        const pct = budget > 0 ? ((item.amount / budget) * 100).toFixed(0) : 0;

        return (
          <div
            key={item.id}
            className="bento-card"
            onClick={() => onEditSpend(item)}
          >
            <div className="bento-card-top">
              <div className="bento-icon-pill">
                {getIcon(item.category)}
              </div>
              <span className="bento-category-tag">
                {item.category || 'GENERAL'}
              </span>
            </div>

            <div className="bento-card-middle">
              <div className="bento-spend-title">{item.name}</div>
              <div className="bento-spend-amount-row">
                <span className="bento-spend-amount">
                  {formatCurrency(item.amount)}
                </span>
                <span className="bento-spend-divider">|</span>
                <span className="bento-spend-pct">{pct}%</span>
              </div>
            </div>

            {/* Micro Progress Bar */}
            <div className="bento-micro-bar-track">
              <div
                className="bento-micro-bar-fill"
                style={{ width: `${Math.min(100, pct * 2.5)}%` }}
              />
            </div>

            <button
              type="button"
              className="bento-delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteSpend(item.id);
              }}
              title="Delete spend"
            >
              <Trash2 size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
