import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  const baseStyles = "px-6 py-2 rounded-md font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold-500 hover:bg-gold-400 text-dark-900",
    secondary: "border border-gold-500 text-gold-500 hover:bg-dark-700",
    danger: "bg-red-600 hover:bg-red-500 text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
