import React from 'react';
import { Home, PieChart, Plus, Share2, Calendar } from 'lucide-react';

export default function BottomDock({
  activeTab = 'home',
  setActiveTab,
  onOpenQuickAdd,
  onOpenMonthPicker,
  onShare,
}) {
  return (
    <div className="bottom-dock-wrapper">
      <div className="bottom-dock-glass">
        <button
          type="button"
          className={`dock-tab-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={18} />
          <span className="dock-tab-label">Home</span>
        </button>

        <button
          type="button"
          className={`dock-tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <PieChart size={18} />
          <span className="dock-tab-label">Analytics</span>
        </button>

        {/* Big Center Action Button */}
        <button
          type="button"
          className="dock-center-add-btn"
          onClick={onOpenQuickAdd}
          aria-label="Add new spend"
        >
          <Plus size={24} strokeWidth={2.6} />
        </button>

        <button
          type="button"
          className="dock-tab-btn"
          onClick={onOpenMonthPicker}
        >
          <Calendar size={18} />
          <span className="dock-tab-label">Months</span>
        </button>

        <button
          type="button"
          className="dock-tab-btn"
          onClick={onShare}
        >
          <Share2 size={18} />
          <span className="dock-tab-label">Share</span>
        </button>
      </div>
    </div>
  );
}
