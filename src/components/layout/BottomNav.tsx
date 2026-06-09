import { Home, Store, List, Receipt, Menu, User, Camera } from 'lucide-react';

type ScreenId = 'home' | 'stores' | 'lists' | 'receipts' | 'scanner' | 'menu' | 'profile' | 'compare';

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Início' },
  { id: 'stores', icon: Store, label: 'Mercados' },
  { id: 'lists', icon: List, label: 'Listas' },
  { id: 'receipts', icon: Receipt, label: 'Recibos' },
  { id: 'scanner', icon: Camera, label: 'Scanner' },
  { id: 'compare', icon: Receipt, label: 'Compare' },
  { id: 'profile', icon: User, label: 'Perfil' },
  { id: 'menu', icon: Menu, label: 'Menu' },
] as const;

interface BottomNavProps {
  active: ScreenId;
  onChange: (id: ScreenId) => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegação principal"
      className="sticky bottom-0 bg-white border-t border-gray-100 flex justify-around items-center h-[62px] px-3 z-10 dark:bg-slate-900 dark:border-slate-800"
    >
      {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex flex-col items-center justify-center gap-[0.18rem] text-[10px] leading-none font-medium min-w-[44px] min-h-[44px] px-2 py-1 transition-colors ${
            active === id
              ? 'text-orange-500'
              : 'text-gray-400 hover:text-gray-600 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <Icon size={20} aria-hidden="true" />
          {label}
        </button>
      ))}
    </nav>
  );
}
