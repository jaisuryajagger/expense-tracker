"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState, useCallback } from "react";
import SummaryCard from "@/components/dashboard/SummaryCard";
import ExpenseChart from "@/components/dashboard/ExpenseChart";
import BudgetProgress from "@/components/dashboard/BudgetProgress";
import ExpenseList from "@/components/expenses/ExpenseList";
import AddExpenseForm from "@/components/expenses/AddExpenseForm";

type Expense = {
  id: string;
  amount: number;
  description: string | null;
  date: Date;
  category: { id: string; name: string; icon: string | null; color: string | null };
};

type Category = {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
};

type Budget = {
  id: string;
  category: Category;
  limitAmount: number;
  spent: number;
};

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [expRes, catRes, budRes] = await Promise.all([
        fetch("/api/expenses?limit=10"),
        fetch("/api/categories"),
        fetch("/api/budgets"),
      ]);

      const expData = await expRes.json();
      const catData = await catRes.json();
      const budData = await budRes.json();

      if (Array.isArray(expData)) setExpenses(expData);
      if (Array.isArray(catData)) setCategories(catData);

      if (Array.isArray(budData) && Array.isArray(expData)) {
        // Calculate spent per budget category
        const budgetsWithSpent = budData.map((b: any) => {
          const spent = expData
            .filter((e: any) => e.categoryId === b.categoryId)
            .reduce((sum: number, e: any) => sum + e.amount, 0);
          return { ...b, spent };
        });
        setBudgets(budgetsWithSpent);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") {
      fetchData();
    } else if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status, fetchData]);

  const handleDeleteExpense = async (id: string) => {
    try {
      const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchData(); // Refresh data
      }
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-6 tracking-tight bg-gradient-to-br from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          Take Control of Your Finances
        </h1>
        <p className="text-xl text-slate-400 mb-10 leading-relaxed">
          Track your expenses, manage your budgets, and achieve your financial goals with our powerful, intuitive dashboard.
        </p>
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 p-8 rounded-3xl w-full max-w-md">
          <p className="text-slate-300 mb-6 font-medium">Please sign in to access your dashboard.</p>
        </div>
      </div>
    );
  }

  const currentMonthExpenses = expenses.filter(
    (e) => new Date(e.date).getMonth() === new Date().getMonth()
  );
  const totalSpentMonth = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Prepare chart data
  const chartDataMap = new Map<string, { value: number; color: string }>();
  expenses.forEach((e) => {
    const existing = chartDataMap.get(e.category.name);
    if (existing) {
      existing.value += e.amount;
    } else {
      chartDataMap.set(e.category.name, {
        value: e.amount,
        color: e.category.color || "#8884d8",
      });
    }
  });
  const chartData = Array.from(chartDataMap, ([name, data]) => ({
    name,
    ...data,
  }));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Total Spent This Month" amount={totalSpentMonth} trend="+2.4% from last month" />
        {/* We can add more summary cards here like Total Budget, Remaining, etc. */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ExpenseChart data={chartData} />
          <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
        </div>
        <div className="space-y-8">
          <AddExpenseForm categories={categories} onAdd={fetchData} />
          <BudgetProgress budgets={budgets} />
        </div>
      </div>
    </div>
  );
}
