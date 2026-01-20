"use client";
import React, { useState } from 'react';
import { useInventory } from '@/context/InventoryContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Printer, Eye } from 'lucide-react';
import Link from 'next/link';

export default function InvoicesPage() {
  const { invoices } = useInventory();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvoices = invoices.filter(inv => 
    inv.id.includes(searchTerm) || 
    inv.date.includes(searchTerm)
  );

  const setForPrint = (inv: any) => {
    localStorage.setItem('current_invoice', JSON.stringify(inv));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gold-400">سجل الفواتير</h2>
      
      <div className="max-w-md">
        <Input 
            label="" 
            placeholder="بحث برقم الفاتورة..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-dark-800 rounded-lg border border-gold-400/20 overflow-hidden">
        <table className="w-full text-right">
            <thead className="bg-dark-700 text-gold-300 text-sm">
                <tr>
                    <th className="p-4">رقم الفاتورة</th>
                    <th className="p-4">التاريخ</th>
                    <th className="p-4">عدد القطع</th>
                    <th className="p-4">إجمالي الوزن</th>
                    <th className="p-4">إجمالي المبلغ</th>
                    <th className="p-4">إجراءات</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
                {filteredInvoices.length === 0 ? (
                    <tr><td colSpan={6} className="p-8 text-center text-gray-500">لا توجد فواتير مسجلة</td></tr>
                ) : (
                    filteredInvoices.map(inv => (
                        <tr key={inv.id} className="hover:bg-dark-700/50">
                            <td className="p-4 text-gold-50">#{inv.id}</td>
                            <td className="p-4 text-gray-400 text-sm">{new Date(inv.date).toLocaleDateString('ar-EG')} {new Date(inv.date).toLocaleTimeString('ar-EG')}</td>
                            <td className="p-4">{inv.items.length}</td>
                            <td className="p-4">{inv.totalWeight.toFixed(2)} جم</td>
                            <td className="p-4 text-gold-400 font-bold">{inv.total.toLocaleString()} ج.م</td>
                            <td className="p-4 flex gap-2">
                                <Link href={`/invoice/${inv.id}`} target="_blank" onClick={() => setForPrint(inv)}>
                                    <Button variant="secondary" className="px-3 py-1 text-xs">
                                        <Printer size={14} className="ml-1" /> طباعة
                                    </Button>
                                </Link>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
      </div>
    </div>
  );
}
