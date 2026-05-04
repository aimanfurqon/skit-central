"use client";

import React, { useState } from 'react';
import { Sidebar } from '@/components/skit/layouts/Sidebar';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Search, 
  TrendingUp,
  TrendingDown,
  Filter,
  Download
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { trackEvent } from '@/lib/analytics';
import { FinanceTransaction } from '@/types';
import { cn } from '@/lib/utils';

const DUMMY_TRANSACTIONS: FinanceTransaction[] = [
  {
    id: '1',
    type: 'pemasukan',
    nominal: 12500000,
    category: 'Sales',
    description: 'Order #SKIT-8829 Batch 1',
    transaction_date: '2026-05-01',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    type: 'pengeluaran',
    nominal: 4500000,
    category: 'Produksi',
    description: 'Pelunasan Bahan Technical Cotton',
    transaction_date: '2026-05-02',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    type: 'pemasukan',
    nominal: 8900000,
    category: 'Sales',
    description: 'Order #SKIT-8830 Shopee',
    transaction_date: '2026-05-03',
    created_at: new Date().toISOString(),
  }
];

export default function FinancePage() {
  const [transactions, setTransactions] = useState(DUMMY_TRANSACTIONS);

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
              Finance
            </h2>
            <p className="text-zinc-500 font-medium">
              Track cash flow and business profitability
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button className="bg-white/5 text-white border border-white/10 hover:bg-white/10 rounded-2xl px-6 font-bold flex items-center gap-2">
              <Download size={18} />
              Export
            </Button>
            
            <Button className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-6 font-bold flex items-center gap-2" onClick={() => trackEvent('add_transaction')}>
              <Plus size={18} />
              Add Transaction
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                <TrendingUp size={20} />
              </div>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Total Pemasukan (Mei)</p>
            </div>
            <p className="text-4xl font-bold text-white">Rp 21.400.000</p>
          </div>
          <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-rose-500/10 text-rose-500 rounded-xl">
                <TrendingDown size={20} />
              </div>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Total Pengeluaran (Mei)</p>
            </div>
            <p className="text-4xl font-bold text-white">Rp 4.500.000</p>
          </div>
        </div>

        <div className="bg-zinc-900/30 border border-white/5 rounded-[2.5rem] backdrop-blur-xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold text-white">Recent Transactions</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
                <Input 
                  placeholder="Search..." 
                  className="pl-9 h-9 w-48 bg-white/5 border-white/5 rounded-xl text-xs"
                />
              </div>
              <Button variant="outline" size="sm" className="h-9 rounded-xl border-white/5 bg-white/5 text-zinc-400">
                <Filter size={14} className="mr-2" />
                Filter
              </Button>
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="text-zinc-400 font-bold py-4 px-8 text-[10px] uppercase tracking-widest">Date</TableHead>
                <TableHead className="text-zinc-400 font-bold py-4 text-[10px] uppercase tracking-widest">Description</TableHead>
                <TableHead className="text-zinc-400 font-bold py-4 text-[10px] uppercase tracking-widest">Category</TableHead>
                <TableHead className="text-zinc-400 font-bold py-4 text-right text-[10px] uppercase tracking-widest">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id} className="hover:bg-white/5 border-white/5 transition-colors">
                  <TableCell className="py-6 px-8 text-zinc-500 text-xs">
                    {new Date(tx.transaction_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </TableCell>
                  <TableCell className="py-6">
                    <span className="font-bold text-white">{tx.description}</span>
                  </TableCell>
                  <TableCell className="py-6">
                    <span className="px-3 py-1 bg-zinc-800 text-zinc-400 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {tx.category}
                    </span>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right py-6 font-bold text-lg px-8",
                    tx.type === 'pemasukan' ? "text-emerald-400" : "text-rose-400"
                  )}>
                    {tx.type === 'pemasukan' ? '+' : '-'} Rp {tx.nominal.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
