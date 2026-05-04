"use client";

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/skit/layouts/Sidebar';
import { StatCard } from '@/components/skit/ui/StatCard';
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  Wallet, 
  ArrowUpRight,
  ArrowDownRight,
  Loader2
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { getDashboardSummary } from '@/lib/supabase/actions';
import { toast } from 'sonner';

export default function Dashboard() {
  const [summary, setSummary] = useState({
    monthlyIncome: 0,
    monthlyExpense: 0,
    totalStock: 0,
    netProfit: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        setLoading(true);
        const data = await getDashboardSummary();
        setSummary(data);
      } catch (error) {
        console.error(error);
        toast.error('Failed to load dashboard summary');
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, []);
  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
                Overview
              </h2>
              <p className="text-zinc-500 font-medium">
                Sistem Manajemen Internal SKIT
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-zinc-900 border border-white/5 rounded-2xl flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-zinc-300 uppercase tracking-widest">
                  Live System
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard 
            title="Monthly Income"
            value={loading ? '...' : `Rp ${summary.monthlyIncome.toLocaleString()}`}
            icon={TrendingUp}
            trend={{ value: "12%", isUp: true }}
            description="Since last month"
          />
          <StatCard 
            title="Monthly Expense"
            value={loading ? '...' : `Rp ${summary.monthlyExpense.toLocaleString()}`}
            icon={TrendingDown}
            trend={{ value: "4%", isUp: false }}
            description="Since last month"
          />
          <StatCard 
            title="Total Stock"
            value={loading ? '...' : `${summary.totalStock.toLocaleString()} Pcs`}
            icon={Package}
            description="Across all locations"
          />
          <StatCard 
            title="Net Profit"
            value={loading ? '...' : `Rp ${summary.netProfit.toLocaleString()}`}
            icon={Wallet}
            trend={{ value: "18%", isUp: true }}
            description="Operational profit"
            className="bg-zinc-100 dark:bg-white text-zinc-950"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white mb-6">Recent Transactions</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-3 rounded-xl",
                        i === 2 ? "bg-rose-500/10 text-rose-500" : "bg-emerald-500/10 text-emerald-500"
                      )}>
                        {i === 2 ? <ArrowDownRight size={20} /> : <ArrowUpRight size={20} />}
                      </div>
                      <div>
                        <p className="font-bold text-white">Order #SKIT-00{i}</p>
                        <p className="text-xs text-zinc-500">Sales • 04 Mei 2026</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn(
                        "font-bold",
                        i === 2 ? "text-rose-400" : "text-emerald-400"
                      )}>
                        {i === 2 ? '-' : '+'} Rp 1.450.000
                      </p>
                      <p className="text-xs text-zinc-500">Completed</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white mb-6">Inventory Status</h3>
              <div className="space-y-6">
                {[
                  { name: "Gudang A", val: 450, color: "bg-white" },
                  { name: "Gudang B", val: 320, color: "bg-zinc-500" },
                  { name: "Konveksi", val: 470, color: "bg-zinc-700" }
                ].map((loc) => (
                  <div key={loc.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400 font-medium">{loc.name}</span>
                      <span className="text-white font-bold">{loc.val} Pcs</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full transition-all duration-1000", loc.color)}
                        style={{ width: `${(loc.val / 500) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-8 bg-white/5" />
              <button className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-zinc-200 transition-colors">
                Manage Inventory
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
