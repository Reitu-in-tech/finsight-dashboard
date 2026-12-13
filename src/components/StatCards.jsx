import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight, PiggyBank } from 'lucide-react';

export default function StatCards({ totalIncome, totalExpenses, formatCurrency }) {
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1) : 0;

  const cards = [
    {
      title: 'Net Balance',
      value: formatCurrency(balance),
      trend: '+12.4% vs last month',
      positive: true,
      icon: Wallet,
      iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      trend: '+8.2% this period',
      positive: true,
      icon: ArrowUpRight,
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      trend: '-4.1% under budget',
      positive: true,
      icon: ArrowDownRight,
      iconBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      trend: 'Target: 35.0%',
      positive: Number(savingsRate) >= 35,
      icon: PiggyBank,
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.title}
              </span>
              <div className={`p-2.5 rounded-xl ${card.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {card.value}
              </h3>
              <p
                className={`text-xs mt-1.5 font-medium ${
                  card.positive
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {card.trend}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}