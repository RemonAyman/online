"use client";
import React, { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useInventory } from '@/context/InventoryContext';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const { user, logs } = useAuth();
  const { invoices } = useInventory();
  const router = useRouter();

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (user?.role !== 'admin') return null;

  const totalSales = invoices.reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gold-400 mb-2">لوحة المدير العام</h2>
        <p className="text-gray-400">مرحباً بك، يمكنك متابعة كل الأنشطة من هنا.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-dark-800 p-6 rounded-lg border border-gold-400/20 shadow-lg">
          <h3 className="text-gray-400 text-sm mb-2">إجمالي المبيعات (الكل)</h3>
          <p className="text-2xl font-bold text-gold-50">{totalSales.toLocaleString()} ج.م</p>
        </div>
        <div className="bg-dark-800 p-6 rounded-lg border border-gold-400/20 shadow-lg">
          <h3 className="text-gray-400 text-sm mb-2">عدد الفواتير</h3>
          <p className="text-2xl font-bold text-gold-50">{invoices.length}</p>
        </div>
        <div className="bg-dark-800 p-6 rounded-lg border border-gold-400/20 shadow-lg">
          <h3 className="text-gray-400 text-sm mb-2">سعر الذهب (21)</h3>
          <p className="text-2xl font-bold text-gold-400">3,650 ج.م</p>
        </div>
        <div className="bg-dark-800 p-6 rounded-lg border border-gold-400/20 shadow-lg">
          <h3 className="text-gray-400 text-sm mb-2">الحركات المسجلة</h3>
          <p className="text-2xl font-bold text-gold-50">{logs.length}</p>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-dark-800 rounded-lg border border-gold-400/20 overflow-hidden">
        <div className="p-6 border-b border-gold-400/10 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gold-100">سجل نشاطات الموظفين</h3>
            <span className="text-xs text-gray-500 bg-dark-900 px-3 py-1 rounded-full border border-gray-700">تحديث لحظي</span>
        </div>
        
        <table className="w-full text-right">
          <thead className="bg-dark-700 text-gold-300 text-sm">
            <tr>
              <th className="p-4 font-normal">المستخدم</th>
              <th className="p-4 font-normal">النشاط</th>
              <th className="p-4 font-normal">التفاصيل</th>
              <th className="p-4 font-normal">التوقيت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {logs.length === 0 ? (
                <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">لا توجد نشاطات مسجلة بعد</td>
                </tr>
            ) : (
                logs.map((log) => (
                <tr key={log.id} className="hover:bg-dark-700/50 transition-colors">
                    <td className="p-4 text-gold-50 font-medium">{log.userName}</td>
                    <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                            log.action.includes('تسجيل') ? 'bg-blue-900/30 text-blue-400' : 
                            log.action.includes('بيع') ? 'bg-green-900/30 text-green-400' :
                            'bg-gray-800 text-gray-300'
                        }`}>
                            {log.action}
                        </span>
                    </td>
                    <td className="p-4 text-gray-400 text-sm">{log.details}</td>
                    <td className="p-4 text-gray-500 text-sm font-mono">{log.timestamp}</td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
