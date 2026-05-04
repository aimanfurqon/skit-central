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
  Database,
  ArrowRightLeft,
  Warehouse,
  Loader2
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { trackEvent } from '@/lib/analytics';
import { Inventory, Product } from '@/types';
import { cn } from '@/lib/utils';
import { getInventory, updateStock } from '@/lib/supabase/actions';
import { toast } from 'sonner';

type InventoryWithProduct = Inventory & { products: Product };

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryWithProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInventory();
  }, []);

  async function fetchInventory() {
    try {
      setLoading(true);
      const data = await getInventory();
      setInventory(data as any);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch inventory');
    } finally {
      setLoading(false);
    }
  }

  const locationCounts = {
    'Gudang A': inventory.filter(i => i.location === 'Gudang A').reduce((acc, curr) => acc + curr.quantity, 0),
    'Gudang B': inventory.filter(i => i.location === 'Gudang B').reduce((acc, curr) => acc + curr.quantity, 0),
    'Konveksi': inventory.filter(i => i.location === 'Konveksi').reduce((acc, curr) => acc + curr.quantity, 0),
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
              Inventory
            </h2>
            <p className="text-zinc-500 font-medium">
              Real-time stock levels across all locations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <Input 
                placeholder="Search inventory..." 
                className="pl-10 w-64 bg-zinc-900/50 border-white/5 rounded-2xl focus:ring-white/10"
              />
            </div>
            
            <Button className="bg-white/5 text-white border border-white/10 hover:bg-white/10 rounded-2xl px-6 font-bold flex items-center gap-2">
              <ArrowRightLeft size={18} />
              Stock Move
            </Button>
            
            <Button className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-6 font-bold flex items-center gap-2" onClick={() => trackEvent('add_stock')}>
              <Plus size={18} />
              Add Stock
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { name: 'Gudang A', icon: Warehouse, count: locationCounts['Gudang A'] },
            { name: 'Gudang B', icon: Warehouse, count: locationCounts['Gudang B'] },
            { name: 'Konveksi', icon: Database, count: locationCounts['Konveksi'] },
          ].map((loc) => (
            <div key={loc.name} className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl group hover:border-white/20 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5 group-hover:bg-white group-hover:text-black transition-all">
                  <loc.icon size={24} />
                </div>
                <span className="text-3xl font-bold text-white">{loading ? '...' : loc.count}</span>
              </div>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">{loc.name}</p>
              <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-700" 
                  style={{ width: `${(loc.count / 1000) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-zinc-900/30 border border-white/5 rounded-[2.5rem] backdrop-blur-xl overflow-hidden">
          <Table>
            <TableHeader className="bg-white/5 border-b border-white/5">
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="w-[100px] text-zinc-400 font-bold py-6 px-8">SKU</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6">PRODUCT</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6">LOCATION</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6 text-right">QUANTITY</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6 text-right">LAST UPDATE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-20 text-center">
                    <Loader2 className="mx-auto animate-spin text-zinc-500" size={32} />
                    <p className="text-zinc-500 mt-4 font-medium">Syncing Stock Levels...</p>
                  </TableCell>
                </TableRow>
              ) : inventory.map((item) => (
                <TableRow key={item.id} className="hover:bg-white/5 border-white/5 transition-colors group">
                  <TableCell className="font-mono text-xs text-zinc-500 py-6 px-8 uppercase tracking-tighter">
                    {item.products?.sku}
                  </TableCell>
                  <TableCell className="py-6">
                    <span className="font-bold text-white">{item.products?.name}</span>
                  </TableCell>
                  <TableCell className="py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                      item.location === 'Konveksi' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : "bg-zinc-100/10 text-zinc-300 border-white/10"
                    )}>
                      {item.location}
                    </span>
                  </TableCell>
                  <TableCell className="text-right py-6 font-bold text-white text-lg">
                    {item.quantity}
                  </TableCell>
                  <TableCell className="text-right py-6 px-8 text-zinc-500 text-sm">
                    {new Date(item.updated_at).toLocaleDateString('id-ID')}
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
