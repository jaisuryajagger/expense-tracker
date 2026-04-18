"use client";

import { DollarSign, TrendingUp } from "lucide-react";

export default function SummaryCard({
  title,
  amount,
  trend,
}: {
  title: string;
  amount: number;
  trend?: string;
}) {
  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 p-6 rounded-3xl">
      <div className="flex items-center gap-4">
        <div className="bg-emerald-500/10 p-4 rounded-2xl">
          <DollarSign className="w-8 h-8 text-emerald-400" />
        </div>
        <div>
          <p className="text-slate-400 font-medium text-sm mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-100">${amount.toFixed(2)}</h3>
          {trend && (
            <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1 font-medium">
              <TrendingUp className="w-4 h-4" />
              {trend}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
