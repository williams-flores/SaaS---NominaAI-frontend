import React from 'react';

// Extend a más props nativas del input si es necesario
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ label, ...props }, ref) => (
  <div className="flex flex-col gap-1.5 w-full">
    {label && <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">{label}</label>}
    <input 
      {...props} 
      ref={ref}
      className={`px-4 py-2.5 bg-white border border-muted rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 shadow-sm ${props.className}`} 
    />
  </div>
));

Input.displayName = "Input";

export default Input;