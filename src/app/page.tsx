import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-dark-900 text-center">
      <div className="border border-gold-400/30 p-12 rounded-lg bg-dark-800 shadow-[0_0_50px_-12px_rgba(212,175,55,0.25)]">
        <h1 className="text-5xl font-bold text-gold-400 mb-6">مجوهرات الملك</h1>
        <p className="text-xl text-gold-100 mb-8">نظام إدارة متكامل للمبيعات والمخزون</p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="px-8 py-3 bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold rounded-md transition-all">
            تسجيل الدخول
          </Link>
          <Link href="/signup" className="px-8 py-3 border border-gold-500 text-gold-500 hover:bg-dark-700 font-bold rounded-md transition-all">
             إنشاء حساب جديد
          </Link>
        </div>
      </div>
    </main>
  );
}
