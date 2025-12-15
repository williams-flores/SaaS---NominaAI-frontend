import React from 'react';

type ButtonProps = {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
};

const Button = ({ onClick, children, variant = 'primary', className = "", disabled = false, type = "button" }: ButtonProps) => {
  const baseStyle = "px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 active:scale-95";
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-indigo-700 hover:text-primary-foreground shadow-lg shadow-indigo-500/30 backdrop-blur-sm disabled:opacity-50 disabled:shadow-none hover:-translate-y-0.5 cursor-pointer ring-offset-background transition-all duration-300",

    secondary: "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 font-semibold shadow-sm disabled:opacity-50 transition-all duration-300",

    danger: "bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 cursor-pointer transition-all duration-200",

    ghost: "text-slate-500 hover:bg-indigo-100 hover:text-primary cursor-pointer transition-all duration-200"
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
