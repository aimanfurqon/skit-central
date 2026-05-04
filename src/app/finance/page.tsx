"use client";

import React, { useEffect, useState } from 'react';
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
  Download,
  Loader2
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { trackEvent } from '@/lib/analytics';
import { FinanceTransaction } from '@/types';
import { cn } from '@/lib/utils';
import { getTransactions, createTransaction } from '@/lib/supabase/actions';
import { toast } from 'sonner';

export default function FinancePage() {
  const [transactions, setTransactions] = useState<FinanceTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    try {
      setLoading(true);
      const data = await getTransactions();
      setTransactions(data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  }

  const handleAddTransaction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const newTx = await createTransaction({
        type: formData.get('type') as 'pemasukan' | 'pengeluaran',
        nominal: Number(formData.get('nominal')),
        category: formData.get('category') as string,
        description: formData.get('description') as string,
        transaction_date: formData.get('transaction_date') as string,
      });

      setTransactions([newTx, ...transactions]);
      setIsAddDialogOpen(false);
      trackEvent('add_transaction', { type: newTx.type, category: newTx.category });
      toast.success('Transaction recorded');
    } catch (error) {
      console.error(error);
      toast.error('Failed to record transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  const totals = {
    income: transactions.filter(t => t.type === 'pemasukan').reduce((acc, curr) => acc + Number(curr.nominal), 0),
    expense: transactions.filter(t => t.type === 'pengeluaran').reduce((acc, curr) => acc + Number(curr.nominal), 0),
  };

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
            
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger render={
                <Button className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-6 font-bold flex items-center gap-2">
                  <Plus size={18} />
                  Add Transaction
                </Button>
              } />
              <DialogContent className="bg-zinc-950 border-white/10 rounded-[2.5rem] p-8 max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-white">New Transaction</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddTransaction} className="space-y-6 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="type" className="text-zinc-400">Type</Label>
                      <Select name="type" defaultValue="pemasukan" required>
                        <SelectTrigger className="bg-white/5 border-white/5 rounded-xl h-12">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-white/10">
                          <SelectItem value="pemasukan">Income (+)</SelectItem>
                          <SelectItem value="pengeluaran">Expense (-)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="transaction_date" className="text-zinc-400">Date</Label>
                      <Input id="transaction_date" name="transaction_date" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="bg-white/5 border-white/5 rounded-xl h-12" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-zinc-400">Category</Label>
                    <Input id="category" name="category" placeholder="e.g. Sales, Production, Marketing" className="bg-white/5 border-white/5 rounded-xl h-12" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nominal" className="text-zinc-400">Amount (IDR)</Label>
                    <Input id="nominal" name="nominal" type="number" placeholder="Rp" className="bg-white/5 border-white/5 rounded-xl h-12" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-zinc-400">Description</Label>
                    <Input id="description" name="description" placeholder="Optional notes..." className="bg-white/5 border-white/5 rounded-xl h-12" />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full h-12 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 mt-4">
                    {isSubmitting ? <Loader2 className="animate-spin" /> : 'Record Transaction'}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                <TrendingUp size={20} />
              </div>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Total Pemasukan</p>
            </div>
            <p className="text-4xl font-bold text-white">Rp {totals.income.toLocaleString()}</p>
          </div>
          <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-rose-500/10 text-rose-500 rounded-xl">
                <TrendingDown size={20} />
              </div>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Total Pengeluaran</p>
            </div>
            <p className="text-4xl font-bold text-white">Rp {totals.expense.toLocaleString()}</p>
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
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="py-20 text-center">
                    <Loader2 className="mx-auto animate-spin text-zinc-500" size={32} />
                    <p className="text-zinc-500 mt-4 font-medium">Fetching Ledger...</p>
                  </TableCell>
                </TableRow>
              ) : transactions.map((tx) => (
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
                    {tx.type === 'pemasukan' ? '+' : '-'} Rp {Number(tx.nominal).toLocaleString()}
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
