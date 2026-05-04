'use server'

import { supabase } from './client';
import { Product, Inventory, FinanceTransaction } from '@/types';
import { revalidatePath } from 'next/cache';

// --- Products Actions ---

export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data as Product[];
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
    .single();
  
  if (error) throw error;
  
  revalidatePath('/products');
  revalidatePath('/');
  return data as Product;
}

// --- Inventory Actions ---

export async function getInventory() {
  const { data, error } = await supabase
    .from('inventory')
    .select('*, products(*)')
    .order('location', { ascending: true });
  
  if (error) throw error;
  return data as (Inventory & { products: Product })[];
}

export async function updateStock(id: string, quantity: number) {
  const { data, error } = await supabase
    .from('inventory')
    .update({ quantity, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  
  revalidatePath('/inventory');
  revalidatePath('/');
  return data;
}

// --- Finance Actions ---

export async function getTransactions() {
  const { data, error } = await supabase
    .from('finance_transactions')
    .select('*')
    .order('transaction_date', { ascending: false });
  
  if (error) throw error;
  return data as FinanceTransaction[];
}

export async function createTransaction(transaction: Omit<FinanceTransaction, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('finance_transactions')
    .insert([transaction])
    .select()
    .single();
  
  if (error) throw error;
  
  revalidatePath('/finance');
  revalidatePath('/');
  return data as FinanceTransaction;
}

// --- Dashboard Summary Action ---

export async function getDashboardSummary() {
  // Parallel fetching for performance
  const [productsRes, inventoryRes, financeRes] = await Promise.all([
    supabase.from('products').select('count'),
    supabase.from('inventory').select('quantity'),
    supabase.from('finance_transactions').select('*')
  ]);

  const totalStock = inventoryRes.data?.reduce((acc, curr) => acc + curr.quantity, 0) || 0;
  
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  
  const monthlyTransactions = financeRes.data?.filter(tx => tx.transaction_date >= firstDayOfMonth) || [];
  
  const monthlyIncome = monthlyTransactions
    .filter(tx => tx.type === 'pemasukan')
    .reduce((acc, curr) => acc + Number(curr.nominal), 0);
    
  const monthlyExpense = monthlyTransactions
    .filter(tx => tx.type === 'pengeluaran')
    .reduce((acc, curr) => acc + Number(curr.nominal), 0);

  return {
    monthlyIncome,
    monthlyExpense,
    totalStock,
    netProfit: monthlyIncome - monthlyExpense
  };
}
