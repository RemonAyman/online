"use client";
import React, { useEffect, useState } from 'react';
import { Product } from '@/context/InventoryContext';

// Basic type for retrieved invoice
interface SavedInvoice {
  id: string;
  date: string;
  items: Product[];
  total: number;
  totalWeight: number;
}

export default function InvoicePage({ params }: { params: { id: string } }) {
  const [invoice, setInvoice] = useState<SavedInvoice | null>(null);

  useEffect(() => {
    // In real app we fetch by ID. Here we just grab "current_invoice" from localstorage for demo
    // or we could search logs. sticking to simple demo.
    const stored = localStorage.getItem('current_invoice');
    if (stored) {
        setInvoice(JSON.parse(stored));
        // Auto print
        setTimeout(() => window.print(), 500);
    }
  }, []);

  if (!invoice) return <div className="p-10 text-center">جاري تحميل الفاتورة...</div>;

  return (
    <div className="min-h-screen bg-white text-black p-8 font-serif">
      {/* Invoice Header */}
      <div className="text-center border-b-2 border-black pb-6 mb-6">
        <h1 className="text-4xl font-bold mb-2">مجوهرات الملك</h1>
        <p>شارع الصاغة - المعز لدين الله الفاطمي</p>
        <p>ت: 01000000000</p>
      </div>

      <div className="flex justify-between mb-8">
        <div>
            <p><strong>رقم الفاتورة:</strong> #{invoice.id}</p>
            <p><strong>التاريخ:</strong> {new Date(invoice.date).toLocaleDateString('ar-EG')}</p>
        </div>
        <div className="text-left">
            <p className="text-gray-600">فاتورة بيع ذهب ومجوهرات</p>
        </div>
      </div>

      {/* Table */}
      <table className="w-full text-right border-collapse mb-8">
        <thead>
            <tr className="border-b border-black">
                <th className="py-2">الصنف</th>
                <th className="py-2">العيار</th>
                <th className="py-2">الوزن (جم)</th>
                <th className="py-2">المصنعية</th>
                <th className="py-2">السعر</th>
            </tr>
        </thead>
        <tbody>
            {invoice.items.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-200">
                    <td className="py-2">{item.name}</td>
                    <td className="py-2">{item.karat}</td>
                    <td className="py-2">{item.weight}</td>
                    <td className="py-2">{item.workmanship}</td>
                    <td className="py-2">{((item.weight * item.pricePerGram) + item.workmanship).toLocaleString()}</td>
                </tr>
            ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-64">
            <div className="flex justify-between mb-2">
                <span>إجمالي الوزن:</span>
                <span>{invoice.totalWeight.toFixed(2)} جم</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t border-black pt-2">
                <span>الإجمالي:</span>
                <span>{invoice.total.toLocaleString()} ج.م</span>
            </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center text-sm text-gray-500">
        <p>البضاعة المباعة ترد وتستبدل خلال 14 يوم بحالتها.</p>
        <p>شكراً لتعاملكم معنا</p>
      </div>

      <style jsx global>{`
        @media print {
            body { background: white; color: black; }
            @page { margin: 0; }
        }
      `}</style>
    </div>
  );
}
