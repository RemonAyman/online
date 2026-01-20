"use client";
import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function SignupPage() {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup -> auto login as employee
    login(email, 'employee', name);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 p-4">
      <div className="w-full max-w-md bg-dark-800 p-8 rounded-lg border border-gold-400/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-gold-400 mb-6 text-center">إنشاء حساب موظف جديد</h2>
        
        <form onSubmit={handleSignup}>
          <Input 
            label="الاسم الكامل" 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="محمد أحمد"
          />
          <Input 
            label="البريد الإلكتروني" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            label="كلمة المرور" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <Button type="submit" className="w-full mt-4">إنشاء الحساب</Button>
        </form>

        <p className="mt-4 text-center text-gray-400">
           لديك حساب بالفعل؟ <Link href="/login" className="text-gold-400 hover:underline">سجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
}
