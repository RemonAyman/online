"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string; // e.g., 'Login', 'Sale', 'Add Product'
  details: string;
  timestamp: string;
}

interface AuthContextType {
  user: User | null;
  logs: ActivityLog[];
  login: (email: string, role: UserRole, name: string) => void;
  logout: () => void;
  logActivity: (action: string, details: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const router = useRouter();

  // Load state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('gold_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedLogs = localStorage.getItem('gold_logs');
    if (storedLogs) setLogs(JSON.parse(storedLogs));
  }, []);

  const saveLogs = (newLogs: ActivityLog[]) => {
    setLogs(newLogs);
    localStorage.setItem('gold_logs', JSON.stringify(newLogs));
  };

  const logActivity = (action: string, details: string) => {
    if (!user) return;
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      action,
      details,
      timestamp: new Date().toLocaleString('ar-EG'), // Arabic formatting
    };
    saveLogs([newLog, ...logs]);
  };

  const login = (email: string, role: UserRole, name: string) => {
    const newUser = { id: Date.now().toString(), name, email, role };
    setUser(newUser);
    localStorage.setItem('gold_user', JSON.stringify(newUser));
    
    // Log the login action directly here, but we need to wait for state update or pass user manually
    // We'll jus do it manually with the newUser object
    const loginLog: ActivityLog = {
      id: Date.now().toString(),
      userId: newUser.id,
      userName: newUser.name,
      action: 'تسجيل دخول',
      details: `تم تسجيل الدخول الساعة ${new Date().toLocaleTimeString('ar-EG')}`,
      timestamp: new Date().toLocaleString('ar-EG'),
    };
    saveLogs([loginLog, ...logs]); // Note: using current 'logs' state is risky if rapid updates, but fine for demo

    if (role === 'admin') router.push('/admin');
    else router.push('/dashboard');
  };

  const logout = () => {
    if (user) {
        logActivity('تسجيل خروج', 'قام المستخدم بتسجيل الخروج');
    }
    setUser(null);
    localStorage.removeItem('gold_user');
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, logs, login, logout, logActivity }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
