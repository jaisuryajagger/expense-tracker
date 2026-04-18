"use client";

import { format } from "date-fns";
import { Trash2 } from "lucide-react";

export default function ExpenseList({
  expenses,
  onDelete,
}: {
  expenses: {
    id: string;
    amount: number;
    description: string | null;
    date: Date;
    category: { name: string; icon: string | null; color: string | null };
  }[];
  onDelete: (id: string) => void;
}) {
  if (expenses.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 p-6 rounded-3xl text-slate-400 text-center py-12">
        <p>No expenses found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 p-6 rounded-3xl overflow-hidden">
      <h3 className="text-xl font-bold text-slate-100 mb-6">Recent Expenses</h3>
      <div className="space-y-4">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors border border-slate-700/50 group"
          >
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl bg-slate-700"
                style={{ backgroundColor: expense.category.color ? `${expense.category.color}20` : undefined }}
              >
                {expense.category.icon}
              </div>
              <div>
                <p className="font-semibold text-slate-200">
                  {expense.description || expense.category.name}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <span>{expense.category.name}</span>
                  <span>•</span>
                  <span>{format(new Date(expense.date), "MMM d, yyyy")}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold text-slate-100">
                -${expense.amount.toFixed(2)}
              </span>
              <button
                onClick={() => onDelete(expense.id)}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                title="Delete expense"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
