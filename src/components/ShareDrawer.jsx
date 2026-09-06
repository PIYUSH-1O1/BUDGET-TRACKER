import React, { useState } from 'react';
import { X, Copy, Check, Share2 } from 'lucide-react';
import { formatCurrency, formatMonthDisplay } from '../utils/monthManager';

export default function ShareDrawer({
  isOpen,
  onClose,
  monthKey,
  budget = 0,
  spends = [],
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const { name, year } = formatMonthDisplay(monthKey);
  const totalSpent = spends.reduce((sum, s) => sum + Number(s.amount || 0), 0);
  const remaining = budget - totalSpent;

  let shareText = `✨ *${name} ${year} Budget Summary*\n`;
  shareText += `━━━━━━━━━━━━━━━━━━━━━\n`;
  shareText += `💰 *Total Budget:* ${formatCurrency(budget)}\n`;
  shareText += `💸 *Total Spent:* ${formatCurrency(totalSpent)}\n`;
  shareText += `🎯 *Remaining:* ${formatCurrency(remaining)} ${remaining >= 0 ? '✅' : '⚠️'}\n\n`;

  if (spends.length > 0) {
    shareText += `📋 *Spends:*\n`;
    spends.forEach((s) => {
      shareText += `• ${s.name}: ${formatCurrency(s.amount)} (${s.category})\n`;
    });
  }
  shareText += `━━━━━━━━━━━━━━━━━━━━━\n`;
  shareText += `Created with SalPlan`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-handle" />

        <div className="drawer-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Share2 size={18} color="#10b981" />
            <h2 className="drawer-title">Share {name} Plan</h2>
          </div>
          <button type="button" className="drawer-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="share-text-preview">{shareText}</div>

        <button type="button" className="drawer-submit-btn" onClick={handleCopy}>
          {copied ? <Check size={18} /> : <Copy size={18} />}
          <span>{copied ? 'Copied to Clipboard!' : 'Copy for WhatsApp / Notes'}</span>
        </button>
      </div>
    </div>
  );
}
