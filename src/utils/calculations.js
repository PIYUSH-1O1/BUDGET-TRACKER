export const formatCurrency = (amount, symbol = '₹') => {
  if (isNaN(amount) || amount === null || amount === undefined) return `${symbol}0`;
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${symbol}${formatted}`;
};

export const analyzeBudget = (budget, spends = []) => {
  const totalSpends = spends.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const leftover = Number(budget || 0) - totalSpends;
  const spentPct = budget > 0 ? (totalSpends / budget) * 100 : 0;
  const leftoverPct = budget > 0 ? (leftover / budget) * 100 : 0;

  // Group by category tag (needs, wants, savings, or other)
  const breakdown = {
    needs: spends.filter(s => s.type === 'needs').reduce((sum, s) => sum + Number(s.amount || 0), 0),
    wants: spends.filter(s => s.type === 'wants').reduce((sum, s) => sum + Number(s.amount || 0), 0),
    savings: spends.filter(s => s.type === 'savings').reduce((sum, s) => sum + Number(s.amount || 0), 0),
  };

  // Find biggest spend
  const sortedSpends = [...spends].sort((a, b) => b.amount - a.amount);
  const topExpense = sortedSpends.length > 0 ? sortedSpends[0] : null;

  // Health Score
  let score = 50;
  if (budget > 0) {
    if (leftover >= 0) {
      score += Math.min(30, (leftover / budget) * 50);
    } else {
      score -= Math.min(40, (Math.abs(leftover) / budget) * 60);
    }
    if (breakdown.savings > 0) {
      score += Math.min(20, (breakdown.savings / budget) * 40);
    }
  }
  score = Math.round(Math.max(10, Math.min(100, score)));

  return {
    budget: Number(budget || 0),
    totalSpends,
    leftover,
    spentPct,
    leftoverPct,
    breakdown,
    topExpense,
    score,
    sortedSpends
  };
};

export const getDaysLeftInMonth = () => {
  const now = new Date();
  const totalDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const currentDay = now.getDate();
  return Math.max(1, totalDays - currentDay + 1);
};

export const generateBlueprintShareText = (month, year, analysis, spends) => {
  let msg = `✨ *My ${month} ${year} Budget Blueprint*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `💰 *Total Budget:* ${formatCurrency(analysis.budget)}\n`;
  msg += `💸 *Total Planned Spends:* ${formatCurrency(analysis.totalSpends)} (${analysis.spentPct.toFixed(0)}%)\n`;
  msg += `🎯 *Net Leftover:* ${formatCurrency(analysis.leftover)} ${analysis.leftover >= 0 ? '✅' : '⚠️ Overbudget'}\n\n`;

  msg += `📋 *Spends Breakdown:*\n`;
  spends.forEach(item => {
    const pct = analysis.budget > 0 ? ((item.amount / analysis.budget) * 100).toFixed(0) : 0;
    msg += `• ${item.name}: ${formatCurrency(item.amount)} (${pct}%)\n`;
  });

  if (analysis.leftover > 0) {
    const days = getDaysLeftInMonth();
    const daily = Math.floor(analysis.leftover / days);
    msg += `\n💡 *Daily Safe Spend:* ${formatCurrency(daily)}/day for next ${days} days\n`;
  }
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `Crafted with SalPlan`;
  return msg;
};
