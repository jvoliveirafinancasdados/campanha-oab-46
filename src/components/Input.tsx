import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
}

export const Input = ({ label, icon, className = '', ...props }: InputProps) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-sm font-medium text-zinc-300">{label}</label>
      <div className="relative">
        <input
          className="
            bg-zinc-900/80 
            border 
            border-zinc-700/50 
            rounded-xl 
            px-4 
            py-3 
            text-zinc-100
            w-full
            placeholder:text-zinc-500
            focus:outline-none 
            focus:border-purple-500 
            focus:ring-2 
            focus:ring-purple-500/20
            transition-all
            duration-200
          "
          {...props}
        />
        {icon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly string[];
}

export const Select = ({ label, options, className = '', ...props }: SelectProps) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-sm font-medium text-zinc-300">{label}</label>
      <select
        className="
          bg-zinc-900/80 
          border 
          border-zinc-700/50 
          rounded-xl 
          px-4 
          py-3 
          text-zinc-100
          focus:outline-none 
          focus:border-purple-500 
          focus:ring-2 
          focus:ring-purple-500/20
          transition-all
          duration-200
          cursor-pointer
          appearance-none
          bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')]
          bg-no-repeat
          bg-[right_12px_center]
          bg-[length:20px]
        "
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-zinc-900">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Toggle = ({ label, checked, onChange }: ToggleProps) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div
          className={`
            w-14 h-7 rounded-full transition-all duration-200
            ${checked ? 'bg-purple-600' : 'bg-zinc-700'}
          `}
        >
          <div
            className={`
              absolute top-1 w-5 h-5 rounded-full bg-white shadow-md
              transition-all duration-200
              ${checked ? 'left-8' : 'left-1'}
            `}
          />
        </div>
      </div>
      <span className="text-zinc-300 group-hover:text-zinc-100 transition-colors">
        {label}
      </span>
    </label>
  );
};
