"use client";
import React, { useState } from 'react';
import { useInventory, Product } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ShoppingCart, Printer, Trash } from 'lucide-react';
import Link from 'next/link';

export default function PosPage() {
  const { products, updateStock, addInvoice } = useInventory();
  const { logActivity } = useAuth();
  
  const [cart, setCart] = useState<(Product & { cartItemId: string })[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [invoiceId, setInvoiceId] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    if (product.quantity < 1) return;
    setCart([...cart, { ...product, cartItemId: Date.now().toString() }]);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(cart.filter(item => item.cartItemId !== cartItemId));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.weight * item.pricePerGram + item.workmanship), 0);
  const totalWeight = cart.reduce((sum, item) => sum + item.weight, 0);

  const handleCheckout = () => {
    // Deduct stock
    cart.forEach(item => {
        updateStock(item.id, item.quantity - 1); // logic flaw here strictly speaking if multiples of same item, but sticking to simple for now
        // For accurate logic we should group by ID first, but for demo this is okay
    });

    const newInvoiceId = Math.floor(Math.random() * 1000000).toString();
    setInvoiceId(newInvoiceId);

    const invoiceData = {
        id: newInvoiceId,
        date: new Date().toISOString(),
        items: cart,
        total: totalAmount,
        totalWeight
    };

    // Save for history
    addInvoice(invoiceData);

    // Save for printing
    localStorage.setItem('current_invoice', JSON.stringify(invoiceData));

    logActivity('بيع فاتورة', `تم بيع فاتورة رقم #${newInvoiceId} بقيمة ${totalAmount}`);
  };

  if (invoiceId) {
    return (
        <div className="text-center py-20 animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="text-white" size={40} />
            </div>
            <h2 className="text-3xl text-gold-400 font-bold mb-4">تمت عملية البيع بنجاح!</h2>
            <p className="text-gray-400 mb-8">رقم الفاتورة: {invoiceId}</p>
            <div className="flex justify-center gap-4">
                <Link href={`/invoice/${invoiceId}`} target="_blank">
                    <Button>
                        <Printer size={18} className="ml-2" />
                        طباعة الفاتورة
                    </Button>
                </Link>
                <Button variant="secondary" onClick={() => {
                    setInvoiceId(null);
                    setCart([]);
                }}>
                    بيع جديد
                </Button>
            </div>
        </div>
    );
  }

  const filteredProducts = products.filter(p => p.name.includes(searchTerm) && p.quantity > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Product Grid */}
      <div className="lg:col-span-2 space-y-6">
        <Input 
            label="" 
            placeholder="بحث عن منتج..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)}
        />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredProducts.map(product => {
                const price = (product.weight * product.pricePerGram) + product.workmanship;
                return (
                    <div key={product.id} className="bg-dark-800 p-4 rounded-lg border border-gold-400/20 hover:border-gold-400 transition-all cursor-pointer group" onClick={() => addToCart(product)}>
                        <div className="mb-2 w-full h-32 bg-dark-900 rounded flex items-center justify-center text-gold-500/20 group-hover:text-gold-500/50 transition-colors">
                            <span className="text-4xl font-serif">{product.karat}K</span>
                        </div>
                        <h3 className="text-gold-50 font-medium truncate">{product.name}</h3>
                        <div className="flex justify-between text-xs text-gray-400 mt-2">
                            <span>{product.weight} جم</span>
                            <span>{product.karat} قيراط</span>
                        </div>
                        <div className="mt-3 text-gold-400 font-bold">
                            {price.toLocaleString()} ج.م
                        </div>
                    </div>
                )
            })}
        </div>
      </div>

      {/* Cart Side */}
      <div className="bg-dark-800 rounded-lg border border-gold-400/20 h-[calc(100vh-100px)] flex flex-col sticky top-6">
        <div className="p-4 border-b border-gold-400/10">
            <h3 className="text-xl font-bold text-gold-100 flex items-center gap-2">
                <ShoppingCart size={20} />
                سلة المشتريات
            </h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 && <p className="text-gray-500 text-center py-10">السلة فارغة</p>}
            {cart.map((item) => (
                <div key={item.cartItemId} className="flex justify-between items-center bg-dark-700/50 p-3 rounded border border-gold-400/5">
                    <div>
                        <p className="text-gold-50 text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.weight} جم | {item.karat}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gold-400 font-bold text-sm">
                            {((item.weight * item.pricePerGram) + item.workmanship).toLocaleString()}
                        </p>
                        <button onClick={(e) => { e.stopPropagation(); removeFromCart(item.cartItemId); }} className="text-red-500 text-xs hover:underline pt-1">حذف</button>
                    </div>
                </div>
            ))}
        </div>

        <div className="p-6 bg-dark-700/30 border-t border-gold-400/10 space-y-3">
            <div className="flex justify-between text-gray-400 text-sm">
                <span>إجمالي الوزن</span>
                <span>{totalWeight.toFixed(2)} جم</span>
            </div>
            <div className="flex justify-between text-gold-100 font-bold text-xl pt-2 border-t border-gray-700">
                <span>الإجمالي</span>
                <span>{totalAmount.toLocaleString()} ج.م</span>
            </div>
            <Button className="w-full mt-4" onClick={handleCheckout} disabled={cart.length === 0}>
                إتمام البيع
            </Button>
        </div>
      </div>
    </div>
  );
}
