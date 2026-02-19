import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'emergency';
  size?: 'sm' | 'md' | 'lg' | 'giant';
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) => {
  const baseStyles = `
    font-semibold 
    rounded-xl 
    transition-all 
    duration-200 
    ease-out
    active:scale-95
    disabled:opacity-50 
    disabled:cursor-not-allowed
    flex 
    items-center 
    justify-center 
    gap-2
  `;

  const variants = {
    primary: 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/30 border border-purple-500/50',
    secondary: 'bg-zinc-700 hover:bg-zinc-600 text-zinc-200 border border-zinc-600/50',
    gold: 'bg-yellow-500 hover:bg-yellow-400 text-zinc-900 shadow-lg shadow-yellow-900/30 border border-yellow-400/50',
    emergency: 'bg-red-600/80 hover:bg-red-500 text-white shadow-lg shadow-red-900/30 border border-red-500/50',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-5 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    giant: 'px-10 py-5 text-xl font-bold tracking-wide',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
