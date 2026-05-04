export type Product = {
  id: string;
  sku: string;
  name: string;
  hpp: number;
  selling_price: number;
  created_at: string;
  updated_at: string;
};

export type Inventory = {
  id: string;
  product_id: string;
  location: 'Gudang A' | 'Gudang B' | 'Konveksi';
  quantity: number;
  updated_at: string;
  products?: Product;
};

export type FinanceTransaction = {
  id: string;
  type: 'pemasukan' | 'pengeluaran';
  nominal: number;
  category: string;
  description: string;
  transaction_date: string;
  created_at: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  event_date: string;
  created_at: string;
};

export type Note = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};
