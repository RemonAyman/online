"use client";
import React, { useState } from 'react';
import { useInventory, Product } from '@/context/InventoryContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Trash2, Plus } from 'lucide-react';

export default function InventoryPage() {
  const { products, addProduct, deleteProduct } = useInventory();
  const [isAdding, setIsAdding] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [karat, setKarat] = useState(21);
  const [weight, setWeight] = useState('');
  const [workmanship, setWorkmanship] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [pricePerGram, setPricePerGram] = useState('3600'); // Default gold price

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
        name,
        category,
        karat: Number(karat),
        weight: Number(weight),
        workmanship: Number(workmanship),
        quantity: Number(quantity),
        pricePerGram: Number(pricePerGram),
        cost: 0, // Ignoring for now
        barcode: Math.floor(Math.random() * 1000000).toString()
    });
    setIsAdding(false);
    // Reset form
    setName('');
    setWeight('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gold-400">إدارة المخزون</h2>
        <Button onClick={() => setIsAdding(!isAdding)}>
            <Plus size={18} className="ml-2" />
            إضافة منتج جديد
        </Button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-dark-800 p-6 rounded-lg border border-gold-400/20 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="اسم القطعة" value={name} onChange={e => setName(e.target.value)} placeholder="خاتم ذهب لازوردي" required />
            <Input label="النوع" value={category} onChange={e => setCategory(e.target.value)} placeholder="خاتم، سلسلة..." required />
            
            <div>
                <label className="text-gold-200 text-sm font-semibold mb-2 block">العيار</label>
                <select 
                    className="w-full bg-dark-800 border border-gold-400/30 rounded-md px-4 py-2 text-gold-50"
                    value={karat}
                    onChange={e => setKarat(Number(e.target.value))}
                >
                    <option value={18}>18</option>
                    <option value={21}>21</option>
                    <option value={24}>24</option>
                </select>
            </div>

            <Input label="الوزن (جرام)" type="number" step="0.01" value={weight} onChange={e => setWeight(e.target.value)} required />
            <Input label="المصنعية (للقطعة)" type="number" value={workmanship} onChange={e => setWorkmanship(e.target.value)} required />
            <Input label="الكمية" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} required />
            <Input label="سعر الجرام الحالي" type="number" value={pricePerGram} onChange={e => setPricePerGram(e.target.value)} required />
            
            <div className="md:col-span-2 pt-4">
                <Button type="submit" className="w-full">حفظ المنتج</Button>
            </div>
        </form>
      )}

      {/* Products Table */}
      <div className="bg-dark-800 rounded-lg border border-gold-400/20 overflow-hidden">
        <table className="w-full text-right">
            <thead className="bg-dark-700 text-gold-300 text-sm">
                <tr>
                    <th className="p-4">الاسم</th>
                    <th className="p-4">العيار</th>
                    <th className="p-4">الوزن</th>
                    <th className="p-4">المصنعية</th>
                    <th className="p-4">السعر التقديري</th>
                    <th className="p-4">الكمية</th>
                    <th className="p-4">إجراءات</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
                {products.map(p => (
                    <tr key={p.id}>
                        <td className="p-4 text-gold-50">{p.name}</td>
                        <td className="p-4"><span className="bg-gold-500/10 text-gold-400 px-2 py-1 rounded text-xs">{p.karat}</span></td>
                        <td className="p-4">{p.weight} جم</td>
                        <td className="p-4">{p.workmanship} ج.م</td>
                        <td className="p-4 font-bold text-green-400">{(p.weight * p.pricePerGram + p.workmanship).toLocaleString()} ج.م</td>
                        <td className="p-4">{p.quantity}</td>
                        <td className="p-4">
                            <button onClick={() => deleteProduct(p.id)} className="text-red-400 hover:text-red-300">
                                <Trash2 size={18} />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
}
