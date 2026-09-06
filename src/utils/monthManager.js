export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const CATEGORY_TAGS = [
  { id: 'ESSENTIALS', label: 'ESSENTIALS', color: '#38bdf8', icon: 'ShoppingCart' },
  { id: 'LEISURE', label: 'LEISURE', color: '#f472b6', icon: 'Utensils' },
  { id: 'COMMUTE', label: 'COMMUTE', color: '#a78bfa', icon: 'Car' },
  { id: 'RECURRING', label: 'RECURRING', color: '#fbbf24', icon: 'Bell' },
  { id: 'SAVINGS', label: 'SAVINGS', color: '#10b981', icon: 'TrendingUp' }
];

export const getMonthKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

export const formatMonthDisplay = (monthKey) => {
  const [year, month] = monthKey.split('-');
  const monthIdx = parseInt(month, 10) - 1;
  return {
    name: MONTH_NAMES[monthIdx] || 'Month',
    year: parseInt(year, 10),
    fullName: `${MONTH_NAMES[monthIdx]} ${year}`
  };
};

export const getAdjacentMonthKey = (monthKey, offset) => {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(year, month - 1 + offset, 1);
  return getMonthKey(date);
};

export const formatCurrency = (amount, symbol = '₹') => {
  if (isNaN(amount) || amount === null || amount === undefined) return `${symbol}0`;
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${symbol}${formatted}`;
};

export const getDaysLeftInGivenMonth = (monthKey) => {
  const [year, month] = monthKey.split('-').map(Number);
  const now = new Date();
  const currentMonthKey = getMonthKey(now);

  const totalDays = new Date(year, month, 0).getDate();

  if (monthKey === currentMonthKey) {
    const currentDay = now.getDate();
    return Math.max(1, totalDays - currentDay + 1);
  } else if (monthKey < currentMonthKey) {
    return 0; // Past month
  } else {
    return totalDays; // Future month
  }
};
