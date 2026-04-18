"use client";

import { AlertTriangle } from "lucide-react";

export default function BudgetProgress({
  budgets,
}: {
  budgets: {
    id: string;
    category: { name: string; color: string | null; icon: string | null };
    limitAmount: number;
    spent: number;
  }[];
}) {
  if (budgets.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 p-6 rounded-3xl text-slate-400 flex items-center justify-center min-h-[200px]">
        <p>No budgets set yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 p-6 rounded-3xl">
      <h3 className="text-xl font-bold text-slate-100 mb-6">Budgets</h3>
      <div className="flex flex-col gap-6">
        {budgets.map((b) => {
          const progress = Math.min((b.spent / b.limitAmount) * 100, 100);
          const isWarning = progress >= 80 && progress < 100;
          const isDanger = progress >= 100;

          return (
            <div key={b.id} className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 font-medium text-slate-200">
                  <span>{b.category.icon}</span>
                  {b.category.name}
                  {isWarning && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                  {isDanger && <AlertTriangle className="w-4 h-4 text-red-500" />}
                </div>
                <div className="text-slate-400">
                  <span className={isDanger ? "text-red-400 font-bold" : "text-slate-200"}>
                    ${b.spent.toFixed(2)}
                  </span>
                  {" "} / ${b.limitAmount.toFixed(2)}
                </div>
              </div>
              <div className="h-3 w-full bg-slate-700/50 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    isDanger ? "bg-red-500" : isWarning ? "bg-amber-400" : "bg-emerald-500"
                  }`}
                  style={{ width: `${progress}%`, backgroundColor: !isDanger && !isWarning ? (b.category.color || undefined) : undefined }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
