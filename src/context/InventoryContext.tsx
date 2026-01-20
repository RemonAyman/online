"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Product {
  id: string;
  name: string;
  category: string; // Ring, Necklace, etc.
  karat: number; // 18, 21, 24
  weight: number; // in grams
  pricePerGram: number; // current gold price (or manual)
  workmanship: number; // masna3eya
  cost: number;
  totalPrice: number;
  quantity: number;
  barcode: string;
}

export interface Invoice {
  id: string;
  date: string;
  items: Product[];
  total: number;
  totalWeight: number;
}

interface InventoryContextType {
  products: Product[];
  invoices: Invoice[];
  addProduct: (product: Omit<Product, 'id' | 'totalPrice'>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, qty: number) => void;
  addInvoice: (invoice: Invoice) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const { logActivity } = useAuth();

  useEffect(() => {
    const storedProds = localStorage.getItem('gold_products');
    if (storedProds) setProducts(JSON.parse(storedProds));

    const storedInvs = localStorage.getItem('gold_invoices');
    if (storedInvs) setInvoices(JSON.parse(storedInvs));
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('gold_products', JSON.stringify(newProducts));
  };
  
  const saveInvoices = (newInvoices: Invoice[]) => {
    setInvoices(newInvoices);
    localStorage.setItem('gold_invoices', JSON.stringify(newInvoices));
  };

  const addProduct = (data: Omit<Product, 'id' | 'totalPrice'>) => {
    const totalPrice = (data.weight * data.pricePerGram) + data.workmanship;
    const newProduct: Product = {
      ...data,
      id: Date.now().toString(),
      totalPrice,
    };
    saveProducts([newProduct, ...products]);
    logActivity('إضافة منتج', `تم إضافة ${data.name} - ${data.weight} جرام`);
  };

  const deleteProduct = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
        logActivity('حذف منتج', `تم حذف ${product.name}`);
        saveProducts(products.filter(p => p.id !== id));
    }
  };

  const updateStock = (id: string, qty: number) => {
    saveProducts(products.map(p => p.id === id ? { ...p, quantity: qty } : p));
  };

  const addInvoice = (invoice: Invoice) => {
    saveInvoices([invoice, ...invoices]);
  };

  return (
    <InventoryContext.Provider value={{ products, invoices, addProduct, deleteProduct, updateStock, addInvoice }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
}
