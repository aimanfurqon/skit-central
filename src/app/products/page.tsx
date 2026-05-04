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
  MoreVertical, 
  Package,
  ArrowUpDown
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { trackEvent } from '@/lib/analytics';
import { Product } from '@/types';
import { toast } from 'sonner';

// Dummy Data
const DUMMY_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'SKIT-TS-BLK-L',
    name: 'Technical Tee - Obsidian Black',
    hpp: 125000,
    selling_price: 299000,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    sku: 'SKIT-SH-ZNC-M',
    name: 'Performance Shorts - Zinc Grey',
    hpp: 150000,
    selling_price: 349000,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9),
      sku: formData.get('sku') as string,
      name: formData.get('name') as string,
      hpp: Number(formData.get('hpp')),
      selling_price: Number(formData.get('selling_price')),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setProducts([...products, newProduct]);
    setIsAddDialogOpen(false);
    
    trackEvent('add_product', { sku: newProduct.sku, name: newProduct.name });
    toast.success('Product added successfully');
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
              Products
            </h2>
            <p className="text-zinc-500 font-medium">
              Manage your technical activewear catalog
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <Input 
                placeholder="Search SKU or Name..." 
                className="pl-10 w-64 bg-zinc-900/50 border-white/5 rounded-2xl focus:ring-white/10"
              />
            </div>
            
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger render={
                <Button className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-6 font-bold flex items-center gap-2">
                  <Plus size={18} />
                  Add Product
                </Button>
              } />
              <DialogContent className="bg-zinc-950 border-white/10 rounded-[2.5rem] p-8 max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-white">New Product</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddProduct} className="space-y-6 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-zinc-400">Product Name</Label>
                    <Input id="name" name="name" placeholder="e.g. Technical Tee" className="bg-white/5 border-white/5 rounded-xl h-12" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sku" className="text-zinc-400">SKU</Label>
                      <Input id="sku" name="sku" placeholder="SKIT-XXX" className="bg-white/5 border-white/5 rounded-xl h-12" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="selling_price" className="text-zinc-400">Selling Price</Label>
                      <Input id="selling_price" name="selling_price" type="number" placeholder="Rp" className="bg-white/5 border-white/5 rounded-xl h-12" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hpp" className="text-zinc-400">HPP (Cost)</Label>
                    <Input id="hpp" name="hpp" type="number" placeholder="Rp" className="bg-white/5 border-white/5 rounded-xl h-12" required />
                  </div>
                  <Button type="submit" className="w-full h-12 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 mt-4">
                    Create Product
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="bg-zinc-900/30 border border-white/5 rounded-[2.5rem] backdrop-blur-xl overflow-hidden">
          <Table>
            <TableHeader className="bg-white/5 border-b border-white/5">
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="w-[100px] text-zinc-400 font-bold py-6 px-8">SKU</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6">PRODUCT NAME</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6 text-right">HPP</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6 text-right">PRICE</TableHead>
                <TableHead className="text-zinc-400 font-bold py-6 text-right">ACTION</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} className="hover:bg-white/5 border-white/5 group transition-colors">
                  <TableCell className="font-mono text-xs text-zinc-500 py-6 px-8 uppercase tracking-tighter">
                    {product.sku}
                  </TableCell>
                  <TableCell className="py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-500">
                        <Package size={20} />
                      </div>
                      <span className="font-bold text-white">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right py-6 text-zinc-400">
                    Rp {product.hpp.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right py-6 font-bold text-white">
                    Rp {product.selling_price.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right py-6 px-8">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-white transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {products.length === 0 && (
            <div className="p-20 text-center">
              <Package className="mx-auto text-zinc-800 mb-4" size={48} />
              <p className="text-zinc-500 font-medium">No products found. Start by adding one.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
