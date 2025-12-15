import React from 'react';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  variant?: 'glass' | 'solid';
};

const Card = ({ children, className = "", variant = 'glass' }: CardProps) => {
  const baseClasses = "rounded-2xl transition-all duration-300";
  
  const variantClasses = {
    glass: "glass border border-white/20 shadow-xl hover:shadow-2xl",
    solid: "bg-white border border-muted shadow-sm hover:shadow-md"
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
