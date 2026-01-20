"use client";
import React, { useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logActivity } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // very basic protection
    const storedUser = localStorage.getItem('gold_user');
    if (!storedUser) {
        router.push('/login');
    }
  }, [router]);

  if (!user) return <div className="p-10 text-center text-gold-400">جاري التحميل...</div>;

  return (
    <div className="flex min-h-screen bg-dark-900">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
            {children}
        </div>
      </main>
    </div>
  );
}
