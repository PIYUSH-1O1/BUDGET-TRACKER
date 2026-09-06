import React, { useState, useEffect } from 'react';
import TopMonthBar from './components/TopMonthBar';
import BudgetHero from './components/BudgetHero';
import BentoGrid from './components/BentoGrid';
import BottomDock from './components/BottomDock';
import QuickAddDrawer from './components/QuickAddDrawer';
import SetupMonthModal from './components/SetupMonthModal';
import MonthPickerDrawer from './components/MonthPickerDrawer';
import AnalyticsModal from './components/AnalyticsModal';
import ShareDrawer from './components/ShareDrawer';
import { getMonthKey, getAdjacentMonthKey } from './utils/monthManager';
import confetti from 'canvas-confetti';

const STORAGE_KEY = 'salplan_multi_month_v1';

export default function App() {
  const [currentMonthKey, setCurrentMonthKey] = useState(() => getMonthKey());
  const [monthsData, setMonthsData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error(e);
      return {};
    }
  });

  // UI state
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [editingSpend, setEditingSpend] = useState(null);
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Sync with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(monthsData));
    } catch (e) {
      console.error(e);
    }
  }, [monthsData]);

  // Current month's data
  const currentData = monthsData[currentMonthKey] || { budget: 0, spends: [] };
  const hasBudget = currentData.budget > 0;

  // Handlers
  const handlePrevMonth = () => {
    setCurrentMonthKey((prev) => getAdjacentMonthKey(prev, -1));
  };

  const handleNextMonth = () => {
    setCurrentMonthKey((prev) => getAdjacentMonthKey(prev, 1));
  };

  const handleSaveBudget = (amount) => {
    setMonthsData((prev) => ({
      ...prev,
      [currentMonthKey]: {
        ...(prev[currentMonthKey] || { spends: [] }),
        budget: amount,
      },
    }));

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#10b981', '#38bdf8', '#ffffff'],
    });
  };

  const handleSaveSpend = (spend) => {
    setMonthsData((prev) => {
      const monthObj = prev[currentMonthKey] || { budget: 0, spends: [] };
      const currentSpends = monthObj.spends || [];
      const existsIndex = currentSpends.findIndex((s) => s.id === spend.id);

      let newSpends;
      if (existsIndex >= 0) {
        newSpends = [...currentSpends];
        newSpends[existsIndex] = spend;
      } else {
        newSpends = [spend, ...currentSpends];
      }

      return {
        ...prev,
        [currentMonthKey]: {
          ...monthObj,
          spends: newSpends,
        },
      };
    });
  };

  const handleDeleteSpend = (id) => {
    setMonthsData((prev) => {
      const monthObj = prev[currentMonthKey] || { budget: 0, spends: [] };
      return {
        ...prev,
        [currentMonthKey]: {
          ...monthObj,
          spends: (monthObj.spends || []).filter((s) => s.id !== id),
        },
      };
    });
  };

  const handleEditSpend = (spend) => {
    setEditingSpend(spend);
    setIsQuickAddOpen(true);
  };

  return (
    <div className="mobile-app-container">
      {/* Top Month Switcher Bar */}
      <TopMonthBar
        currentMonthKey={currentMonthKey}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onOpenMonthPicker={() => setIsMonthPickerOpen(true)}
      />

      {/* Main Content Area */}
      {!hasBudget ? (
        <SetupMonthModal
          monthKey={currentMonthKey}
          onSaveBudget={handleSaveBudget}
        />
      ) : (
        <main className="dashboard-content-scrollable">
          {/* Budget Hero Section */}
          <BudgetHero
            budget={currentData.budget}
            spends={currentData.spends || []}
            onUpdateBudget={handleSaveBudget}
          />

          {/* 2-Column Frosted Glass Bento Grid */}
          <BentoGrid
            spends={currentData.spends || []}
            budget={currentData.budget}
            onEditSpend={handleEditSpend}
            onDeleteSpend={handleDeleteSpend}
            onOpenQuickAdd={() => {
              setEditingSpend(null);
              setIsQuickAddOpen(true);
            }}
          />
        </main>
      )}

      {/* Floating Bottom Dock */}
      <BottomDock
        activeTab={isAnalyticsOpen ? 'analytics' : 'home'}
        setActiveTab={(tab) => {
          if (tab === 'analytics') setIsAnalyticsOpen(true);
          else setIsAnalyticsOpen(false);
        }}
        onOpenQuickAdd={() => {
          setEditingSpend(null);
          setIsQuickAddOpen(true);
        }}
        onOpenMonthPicker={() => setIsMonthPickerOpen(true)}
        onShare={() => setIsShareOpen(true)}
      />

      {/* Quick Add / Edit Drawer */}
      <QuickAddDrawer
        isOpen={isQuickAddOpen}
        onClose={() => {
          setIsQuickAddOpen(false);
          setEditingSpend(null);
        }}
        onSaveSpend={handleSaveSpend}
        editingSpend={editingSpend}
      />

      {/* Month Picker Drawer */}
      <MonthPickerDrawer
        isOpen={isMonthPickerOpen}
        onClose={() => setIsMonthPickerOpen(false)}
        currentMonthKey={currentMonthKey}
        allMonthsData={monthsData}
        onSelectMonth={(key) => setCurrentMonthKey(key)}
      />

      {/* Analytics Modal */}
      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        monthKey={currentMonthKey}
        budget={currentData.budget}
        spends={currentData.spends || []}
      />

      {/* Share Drawer */}
      <ShareDrawer
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        monthKey={currentMonthKey}
        budget={currentData.budget}
        spends={currentData.spends || []}
      />
    </div>
  );
}
