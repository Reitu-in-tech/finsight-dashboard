import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Edit2, Check } from 'lucide-react';

export default function BudgetProgress({ budgets, transactions, onUpdateBudget, formatCurrency }) {
  const [editingCategory, setEditingCategory] = useState(null);
  const [tempLimit, setTempLimit] = useState('');

  const startEdit = (budget) => {
    setEditingCategory(budget.category);
    setTempLimit(budget.limit.toString());
  };

  const saveEdit = (category) => {
    const parsed = parseFloat(tempLimit);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateBudget(category, parsed);
    }
    setEditingCategory(null);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Monthly Budgets
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click the edit icon to adjust category limits
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {budgets.map((budget) => {
          const spent = transactions
            .filter((t) => t.type === 'expense' && t.category === budget.category)
            .reduce((sum, t) => sum + t.amount, 0);

          const percentage = Math.min((spent / budget.limit) * 100, 100);
          const isOver = spent > budget.limit;
          const isWarning = !isOver && percentage >= 80;

          let barColor = 'bg-indigo-600 dark:bg-indigo-500';
          if (isOver) barColor = 'bg-rose-500';
          else if (isWarning) barColor = 'bg-amber-500';

          return (
            <div key={budget.category} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {budget.category}
                  </span>
                  {isOver ? (
                    <AlertCircle className="w-4 h-4 text-rose-500" title="Over budget" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500/70" />
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formatCurrency(spent)}
                  </span>
                  <span className="text-slate-400">/</span>

                  {editingCategory === budget.category ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        value={tempLimit}
                        onChange={(e) => setTempLimit(e.target.value)}
                        className="w-20 px-1.5 py-0.5 text-xs rounded border border-indigo-500 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        onClick={() => saveEdit(budget.category)}
                        className="p-1 text-emerald-600 hover:bg-emerald-500/10 rounded"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500 dark:text-slate-400">
                        {formatCurrency(budget.limit)}
                      </span>
                      <button
                        onClick={() => startEdit(budget)}
                        className="text-slate-400 hover:text-indigo-500 transition-colors"
                        title="Edit budget limit"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}