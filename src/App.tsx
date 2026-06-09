import { useEffect, useState } from 'react';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { useAuth } from './contexts/AuthContext';
import { HomePage } from './pages/HomePage';
import { ListsPage } from './pages/ListsPage';
import { LoginPage } from './pages/LoginPage';
import { MenuPage } from './pages/MenuPage';
import { ProfilePage } from './pages/ProfilePage';
import { ReceiptsPage } from './pages/ReceiptsPage';
import { RegisterPage } from './pages/RegisterPage';
import { ScannerPage } from './pages/ScannerPage';
import { StoresPage } from './pages/StoresPage';
import { ComparePricesPage } from './pages/ComparePricesPage';

type ScreenId = 'home' | 'stores' | 'lists' | 'receipts' | 'scanner' | 'menu' | 'profile' | 'compare';

export default function App() {
  const [activePage, setActivePage] = useState<ScreenId>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const pages: Record<ScreenId, JSX.Element> = {
    home: <HomePage searchQuery={searchQuery} onNavigate={setActivePage} />,
    stores: <StoresPage />,
    lists: <ListsPage />,
    receipts: <ReceiptsPage />,
    scanner: <ScannerPage />,
    menu: <MenuPage darkMode={darkMode} onToggleDarkMode={() => setDarkMode((prev) => !prev)} />,
    profile: <ProfilePage />,
    compare: <ComparePricesPage />,
  };

  if (!isAuthenticated) {
    return authView === 'register' ? (
      <RegisterPage onSwitchToLogin={() => setAuthView('login')} />
    ) : (
      <LoginPage onSwitchToRegister={() => setAuthView('register')} />
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex flex-col h-dvh w-full max-w-screen-xl mx-auto">
        <Header searchQuery={searchQuery} onSearch={setSearchQuery} darkMode={darkMode} onToggleDarkMode={() => setDarkMode((prev) => !prev)} />
        {pages[activePage]}
        <BottomNav active={activePage} onChange={setActivePage} />
      </div>
    </div>
  );
}
