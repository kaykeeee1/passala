import { useState } from 'react';
import { Search, Bell, UserCircle, MapPin, X, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Header({ searchQuery, onSearch, darkMode, onToggleDarkMode }: HeaderProps) {
  const [isSearching, setIsSearching] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-10 dark:bg-slate-900 dark:border-slate-800">
      <div className="mx-auto w-full max-w-screen-xl px-4 pt-3 pb-2 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1.5" fill="white" />
                <rect x="12" y="3" width="7" height="7" rx="1.5" fill="white" opacity="0.7" />
                <rect x="3" y="12" width="7" height="7" rx="1.5" fill="white" opacity="0.7" />
                <rect x="12" y="12" width="7" height="7" rx="1.5" fill="white" opacity="0.5" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 leading-none dark:text-white">passaLa</p>
              <p className="text-[9px] text-orange-500 font-medium tracking-wide">mercados</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Alternar modo escuro"
              className="text-gray-500 hover:text-orange-500 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {isSearching ? (
              <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-2 w-full dark:border-slate-700 dark:bg-slate-800">
                <Search size={16} className="text-gray-400" aria-hidden="true" />
                <input
                  value={searchQuery}
                  onChange={(event) => onSearch(event.target.value)}
                  className="flex-1 bg-transparent text-sm text-gray-900 outline-none dark:text-slate-100"
                  placeholder="Buscar produtos, mercados..."
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    setIsSearching(false);
                    onSearch('');
                  }}
                  className="text-gray-400 hover:text-gray-600"
                  aria-label="Fechar busca"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <button
                  aria-label="Pesquisar"
                  className="text-gray-500 hover:text-orange-500 transition-colors"
                  onClick={() => setIsSearching(true)}
                >
                  <Search size={20} />
                </button>
                <button aria-label="Notificações" className="text-gray-500 hover:text-orange-500 transition-colors">
                  <Bell size={20} />
                </button>
                <button aria-label="Perfil" className="text-gray-500 hover:text-orange-500 transition-colors">
                  <UserCircle size={20} />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-500 pb-1 dark:text-slate-400">
          <MapPin size={13} className="text-orange-500 flex-shrink-0" />
          <span>Registro, SP ·</span>
          <span className="font-medium text-gray-800 dark:text-slate-100">Bairro Centro</span>
        </div>
      </div>
    </header>
  );
}
