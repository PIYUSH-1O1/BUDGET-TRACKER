import React, { useState } from 'react';
import DonutChart from './DonutChart';
import { formatCurrency, analyzeBudget, getDaysLeftInMonth, generateBlueprintShareText } from '../../utils/calculations';
import {
  Share2,
  Check,
  Edit3,
  RotateCcw,
  Sparkles,
  Calendar,
  AlertCircle,
  TrendingUp,
  ShieldCheck,
  Flame,
  ArrowUpRight
} from 'lucide-react';

export default function FinalPresentation({
  month,
  budgetAmount,
  spends,
  onEditSpends,
  onResetAll,
}) {
  const [copied, setCopied] = useState(false);
  const analysis = analyzeBudget(budgetAmount, spends);
  const daysLeft = getDaysLeftInMonth();
  const safeDaily = analysis.leftover > 0 ? Math.floor(analysis.leftover / daysLeft) : 0;

  const handleShare = async () => {
    const text = generateBlueprintShareText(month, new Date().getFullYear(), analysis, spends);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (e) {
      console.error(e);
    }
  };

  const getScoreBadge = () => {
    if (analysis.score >= 80) {
      return { text: `Grade A • ${analysis.score}/100`, class: 'grade-green', desc: 'Outstanding Budgeting! Excellent surplus balance.' };
    } else if (analysis.score >= 50) {
      return { text: `Grade B • ${analysis.score}/100`, class: 'grade-yellow', desc: 'Balanced Budget. Healthy control on expenses.' };
    } else {
      return { text: `Warning • ${analysis.score}/100`, class: 'grade-red', desc: 'Expenses exceed or match total income closely.' };
    }
  };

  const badge = getScoreBadge();

  return (
    <div className="presentation-container fade-in">
      {/* Top Bar Navigation */}
      <div className="presentation-nav">
        <div className="nav-title-group">
          <span className="badge-month-pill">
            <Calendar size={12} /> {month.toUpperCase()} 2026
          </span>
          <h1 className="nav-heading">Budget Blueprint</h1>
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="btn-icon-soft"
            onClick={onEditSpends}
            title="Edit Spends"
          >
            <Edit3 size={16} />
          </button>
          <button
            type="button"
            className="btn-icon-soft"
            onClick={handleShare}
            title="Share"
          >
            {copied ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
          </button>
        </div>
      </div>

      {/* KPI Hero Cards */}
      <div className="kpi-hero-card">
        <div className="kpi-top-row">
          <span className="kpi-label">NET MONTHLY LEFTOVER</span>
          <span className={`kpi-score-badge ${badge.class}`}>
            <Sparkles size={12} /> {badge.text}
          </span>
        </div>

        <div className="kpi-main-balance-row">
          <div
            className={`kpi-main-balance ${
              analysis.leftover >= 0 ? 'color-positive' : 'color-negative'
            }`}
          >
            {formatCurrency(analysis.leftover)}
          </div>
          <span className="kpi-subtext">
            {analysis.leftover >= 0
              ? `${analysis.leftoverPct.toFixed(0)}% surplus remaining`
              : `${formatCurrency(Math.abs(analysis.leftover))} over budget!`}
          </span>
        </div>

        <div className="kpi-stats-grid">
          <div className="kpi-stat-item">
            <span className="stat-label">TOTAL BUDGET</span>
            <span className="stat-num">{formatCurrency(analysis.budget)}</span>
          </div>
          <div className="kpi-stat-item">
            <span className="stat-label">PLANNED SPENDS</span>
            <span className="stat-num" style={{ color: '#f472b6' }}>
              {formatCurrency(analysis.totalSpends)}
            </span>
          </div>
          <div className="kpi-stat-item">
            <span className="stat-label">SPENT RATIO</span>
            <span className="stat-num">{analysis.spentPct.toFixed(0)}%</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="kpi-meter-track">
          <div
            className="kpi-meter-fill"
            style={{
              width: `${Math.min(100, analysis.spentPct)}%`,
              background:
                analysis.spentPct > 100
                  ? 'linear-gradient(90deg, #f43f5e, #fb7185)'
                  : 'linear-gradient(90deg, #38bdf8, #818cf8, #10b981)',
            }}
          />
        </div>
      </div>

      {/* Daily Safe Spend Card */}
      {analysis.leftover > 0 && (
        <div className="daily-allowance-glass">
          <div className="allowance-left">
            <div className="allowance-icon">
              <Flame size={20} color="#06b6d4" />
            </div>
            <div>
              <div className="allowance-title">Daily Safe Allowance</div>
              <div className="allowance-desc">
                For {daysLeft} remaining days in {month}
              </div>
            </div>
          </div>
          <div className="allowance-amount">{formatCurrency(safeDaily)}/day</div>
        </div>
      )}

      {/* Chart Section */}
      <div className="chart-section-card">
        <div className="section-title-wrap">
          <h2 className="section-title">Visual Spend Breakdown</h2>
          <span className="section-subtitle">Interactive category distribution</span>
        </div>

        <DonutChart spends={spends} totalBudget={analysis.budget} />
      </div>

      {/* Categorized Needs, Wants, Savings Split */}
      <div className="split-summary-row">
        <div className="split-box needs-border">
          <span className="split-box-label">ESSENTIALS</span>
          <span className="split-box-amount">
            {formatCurrency(analysis.breakdown.needs)}
          </span>
          <span className="split-box-pct">
            {analysis.budget > 0
              ? `${((analysis.breakdown.needs / analysis.budget) * 100).toFixed(0)}%`
              : '0%'}
          </span>
        </div>
        <div className="split-box wants-border">
          <span className="split-box-label">LIFESTYLE</span>
          <span className="split-box-amount">
            {formatCurrency(analysis.breakdown.wants)}
          </span>
          <span className="split-box-pct">
            {analysis.budget > 0
              ? `${((analysis.breakdown.wants / analysis.budget) * 100).toFixed(0)}%`
              : '0%'}
          </span>
        </div>
        <div className="split-box savings-border">
          <span className="split-box-label">SAVINGS</span>
          <span className="split-box-amount">
            {formatCurrency(analysis.breakdown.savings)}
          </span>
          <span className="split-box-pct">
            {analysis.budget > 0
              ? `${((analysis.breakdown.savings / analysis.budget) * 100).toFixed(0)}%`
              : '0%'}
          </span>
        </div>
      </div>

      {/* Ranked Spends List */}
      <div className="ranked-spends-card">
        <h2 className="section-title" style={{ marginBottom: 14 }}>
          Planned Spends Ranking
        </h2>
        <div className="ranked-list">
          {analysis.sortedSpends.map((item, idx) => {
            const itemPct = analysis.budget > 0
              ? ((item.amount / analysis.budget) * 100).toFixed(1)
              : 0;

            return (
              <div key={item.id || idx} className="ranked-item-row">
                <div className="ranked-left">
                  <span className="ranked-number">#{idx + 1}</span>
                  <div>
                    <div className="ranked-name">{item.name}</div>
                    <div className="ranked-bar-track">
                      <div
                        className="ranked-bar-fill"
                        style={{
                          width: `${Math.min(100, itemPct * 2)}%`,
                          background:
                            item.type === 'needs'
                              ? '#38bdf8'
                              : item.type === 'wants'
                              ? '#f472b6'
                              : '#10b981',
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="ranked-right">
                  <span className="ranked-amount">
                    {formatCurrency(item.amount)}
                  </span>
                  <span className="ranked-pct">{itemPct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smart Analysis Insights */}
      <div className="insights-card">
        <div className="insight-header">
          <Sparkles size={16} color="#8b5cf6" />
          <h2 className="section-title" style={{ fontSize: '0.95rem' }}>
            Financial Insights for {month}
          </h2>
        </div>
        <div className="insight-bullets">
          {analysis.topExpense && (
            <div className="insight-bullet-item">
              <span className="bullet-dot" />
              <span>
                <strong>{analysis.topExpense.name}</strong> is your single highest
                spend at <strong>{formatCurrency(analysis.topExpense.amount)}</strong>{' '}
                ({((analysis.topExpense.amount / analysis.budget) * 100).toFixed(0)}% of total budget).
              </span>
            </div>
          )}
          {analysis.leftover > 0 ? (
            <div className="insight-bullet-item">
              <span className="bullet-dot" style={{ background: '#10b981' }} />
              <span>
                You have a surplus of <strong>{formatCurrency(analysis.leftover)}</strong>{' '}
                left. You can put this toward an Emergency Fund or SIP!
              </span>
            </div>
          ) : (
            <div className="insight-bullet-item">
              <span className="bullet-dot" style={{ background: '#f43f5e' }} />
              <span>
                Your planned spends exceed your budget by{' '}
                <strong>{formatCurrency(Math.abs(analysis.leftover))}</strong>.
                Consider reducing non-essential lifestyle expenses.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="presentation-actions-row">
        <button
          type="button"
          className="btn-action-primary"
          onClick={handleShare}
        >
          {copied ? <Check size={18} /> : <Share2 size={18} />}
          <span>{copied ? 'Summary Copied!' : 'Share on WhatsApp'}</span>
        </button>

        <button
          type="button"
          className="btn-action-secondary"
          onClick={onEditSpends}
        >
          <Edit3 size={16} />
          <span>Edit Spends</span>
        </button>

        <button
          type="button"
          className="btn-action-ghost"
          onClick={onResetAll}
        >
          <RotateCcw size={16} />
          <span>New Month Budget</span>
        </button>
      </div>
    </div>
  );
}
