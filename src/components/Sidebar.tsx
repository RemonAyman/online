"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingCart, Package, Users, LogOut, FileText } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function Sidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const links = [
    { name: 'الرئيسية', href: '/dashboard', icon: LayoutDashboard, role: 'all' },
    { name: 'نقطة البيع', href: '/pos', icon: ShoppingCart, role: 'all' },
    { name: 'المخزون', href: '/inventory', icon: Package, role: 'all' },
    { name: 'الفواتير', href: '/invoices', icon: FileText, role: 'all' },
    { name: 'الموظفين (Admin)', href: '/admin', icon: Users, role: 'admin' },
  ];

  return (
    <aside className="w-64 bg-dark-800 border-l border-gold-400/20 h-screen flex flex-col sticky top-0">
      <div className="p-6 border-b border-gold-400/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-dark-900 font-bold text-xl">
           م
        </div>
        <div>
           <h1 className="text-gold-400 font-bold">مجوهرات الملك</h1>
           <p className="text-xs text-gray-400">نظام الإدارة</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          if (link.role === 'admin' && user?.role !== 'admin') return null;
          
          const isActive = pathname === link.href;
          const Icon = link.icon;
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
                isActive 
                  ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20' 
                  : 'text-gray-400 hover:text-gold-200 hover:bg-dark-700'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gold-400/10">
        <div className="flex items-center gap-3 mb-4 px-2">
           <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs">
              {user?.name?.[0]}
           </div>
           <div className="overflow-hidden">
              <p className="text-sm text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.role === 'admin' ? 'مدير' : 'موظف'}</p>
           </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-md transition-all text-sm"
        >
          <LogOut size={16} />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
