import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div
      className={`
        bg-zinc-800/80 
        border border-purple-600/30 
        rounded-2xl 
        p-5 
        shadow-lg 
        shadow-purple-900/10
        backdrop-blur-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
};
