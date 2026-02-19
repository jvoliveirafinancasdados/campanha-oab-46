import { Shield, Sword, Scroll } from 'lucide-react';
import type { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav = ({ activeScreen, onNavigate }: BottomNavProps) => {
  const navItems: { screen: Screen; label: string; icon: React.ReactNode }[] = [
    { screen: 'status', label: 'Status', icon: <Shield size={24} /> },
    { screen: 'arena', label: 'Arena', icon: <Sword size={24} /> },
    { screen: 'inventario', label: 'Inventário', icon: <Scroll size={24} /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 border-t border-purple-600/20 backdrop-blur-md pb-safe">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {navItems.map(({ screen, label, icon }) => {
          const isActive = activeScreen === screen;
          return (
            <button
              key={screen}
              onClick={() => onNavigate(screen)}
              className={`
                flex flex-col items-center justify-center gap-1
                w-20 py-2 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'text-purple-400' 
                  : 'text-zinc-500 hover:text-zinc-300'
                }
              `}
            >
              <div className={`${isActive ? 'drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]' : ''}`}>
                {icon}
              </div>
              <span className={`text-xs font-medium ${isActive ? 'text-purple-400' : ''}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
