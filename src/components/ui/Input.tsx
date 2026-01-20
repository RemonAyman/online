import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2 mb-4 w-full">
      <label className="text-gold-200 text-sm font-semibold">{label}</label>
      <input
        className={`bg-dark-800 border border-gold-400/30 rounded-md px-4 py-2 text-gold-50 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/50 transition-all placeholder:text-gray-600 ${className}`}
        {...props}
      />
    </div>
  );
}
