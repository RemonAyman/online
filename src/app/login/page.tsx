"use client";
import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Just for show in this demo
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        setError('يرجى ملء جميع الحقول');
        return;
    }
    
    // Simple mock logic: 
    // admin@gold.com -> Admin
    // anything else -> Employee
    if (email === 'admin@gold.com') {
        login(email, 'admin', 'المدير العام');
    } else {
        // In a real app, we'd fetch the name from DB. Here we pretend.
        login(email, 'employee', 'موظف مبيعات');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 p-4">
      <div className="w-full max-w-md bg-dark-800 p-8 rounded-lg border border-gold-400/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-gold-400 mb-6 text-center">تسجيل الدخول</h2>
        
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleLogin}>
          <Input 
            label="البريد الإلكتروني" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@gold.com"
          />
          <Input 
            label="كمة المرور" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <Button type="submit" className="w-full mt-4">الدخول للنظام</Button>
        </form>

        <p className="mt-4 text-center text-gray-400">
           ليس لديك حساب؟ <Link href="/signup" className="text-gold-400 hover:underline">سجل الآن</Link>
        </p>
      </div>
    </div>
  );
}
