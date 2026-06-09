import { useEffect, useState } from 'react';
import { Heart, Settings, HelpCircle, CreditCard, ShoppingBag, UserCircle, LucideIcon } from 'lucide-react';

const menuItems: Array<{ id: MenuSection; label: string; description: string; icon: LucideIcon }> = [
  { id: 'favorites', label: 'Favoritos', description: 'Produtos salvos', icon: Heart },
  { id: 'orders', label: 'Pedidos', description: 'Ver histórico de pedidos', icon: ShoppingBag },
  { id: 'payment', label: 'Pagamento', description: 'Formas de pagamento', icon: CreditCard },
  { id: 'settings', label: 'Configurações', description: 'Ajustar preferências', icon: Settings },
  { id: 'help', label: 'Ajuda', description: 'Central de suporte', icon: HelpCircle },
];

type MenuSection = 'favorites' | 'orders' | 'payment' | 'settings' | 'help';

interface MenuPageProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

type FavoriteProduct = {
  id: string;
  name: string;
  store: string;
  price: number;
  emoji: string;
};

type Order = {
  id: string;
  store: string;
  date: string;
  total: number;
  status: string;
  items: string[];
};

type PaymentMethod = {
  id: string;
  label: string;
  detail: string;
  active: boolean;
};

type SettingOption = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

const favoriteProducts: FavoriteProduct[] = [
  { id: '1', name: 'Iogurte Natural', store: 'Mercado Azul', price: 6.9, emoji: '🥛' },
  { id: '2', name: 'Pão de forma integral', store: 'SuperMix', price: 10.5, emoji: '🍞' },
  { id: '3', name: 'Café torrado', store: 'Mercado Novo', price: 18.9, emoji: '☕' },
];

const orderHistory: Order[] = [
  {
    id: '1',
    store: 'Mercado Azul',
    date: '02 jun',
    total: 124.78,
    status: 'Entregue',
    items: ['Arroz 5kg', 'Leite integral', 'Frango 1kg'],
  },
  {
    id: '2',
    store: 'SuperMix',
    date: '30 mai',
    total: 78.22,
    status: 'Entregue',
    items: ['Pão de forma', 'Café 500g', 'Ovos 12 unidades'],
  },
  {
    id: '3',
    store: 'Quitanda da Feira',
    date: '27 mai',
    total: 92.45,
    status: 'Em entrega',
    items: ['Banana', 'Tomate', 'Alface'],
  },
];

const paymentMethods: PaymentMethod[] = [
  { id: '1', label: 'Visa', detail: '•••• 1234 • 09/27', active: true },
  { id: '2', label: 'Pix', detail: 'pix@passala.com', active: false },
  { id: '3', label: 'Boleto', detail: 'Pagar na próxima compra', active: false },
];

const settingsOptions: SettingOption[] = [
  { id: 'notifications', label: 'Notificações', description: 'Receba alertas de ofertas e novidades', enabled: true },
  { id: 'darkMode', label: 'Modo escuro', description: 'Ativar tema escuro no app', enabled: false },
  { id: 'saveAddresses', label: 'Salvar endereço', description: 'Lembrar seus endereços preferidos', enabled: true },
];

export function MenuPage({ darkMode, onToggleDarkMode }: MenuPageProps) {
  const [selectedMenu, setSelectedMenu] = useState<MenuSection>('favorites');
  const [loggedIn, setLoggedIn] = useState(true);
  const [accountName, setAccountName] = useState('Maria');
  const [accountEmail, setAccountEmail] = useState('maria@passala.com');
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountEmail, setNewAccountEmail] = useState('');
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [settings, setSettings] = useState(settingsOptions);
  const [methods, setMethods] = useState(paymentMethods);

  useEffect(() => {
    setSettings((current) =>
      current.map((setting) =>
        setting.id === 'darkMode' ? { ...setting, enabled: darkMode } : setting,
      ),
    );
  }, [darkMode]);

  const handleToggleSetting = (id: string) => {
    if (id === 'darkMode') {
      onToggleDarkMode();
      setSettings((current) =>
        current.map((setting) =>
          setting.id === 'darkMode' ? { ...setting, enabled: !setting.enabled } : setting,
        ),
      );
      return;
    }

    setSettings((current) =>
      current.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting,
      ),
    );
  };

  const handleSetActivePayment = (id: string) => {
    setMethods((current) =>
      current.map((method) => ({ ...method, active: method.id === id })),
    );
  };

  const handleCreateAccount = () => {
    const name = newAccountName.trim();
    const email = newAccountEmail.trim();
    if (!name || !email) return;

    setAccountName(name);
    setAccountEmail(email);
    setLoggedIn(true);
    setCreatingAccount(false);
    setSelectedMenu('favorites');
    setNewAccountName('');
    setNewAccountEmail('');
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setSelectedMenu('help');
  };

  const renderSection = () => {
    if (!loggedIn) {
      return (
        <div className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Ainda não está conectado</p>
          <p className="mt-2 text-[12px] text-gray-600">Crie sua conta para salvar favoritos, pedidos e formas de pagamento.</p>

          {creatingAccount ? (
            <div className="mt-4 space-y-3">
              <label className="block text-[11px] font-semibold text-gray-500">Nome completo</label>
              <input
                value={newAccountName}
                onChange={(event) => setNewAccountName(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-300"
                placeholder="Seu nome"
              />
              <label className="block text-[11px] font-semibold text-gray-500">Email</label>
              <input
                value={newAccountEmail}
                onChange={(event) => setNewAccountEmail(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-300"
                placeholder="email@exemplo.com"
              />
              <button
                type="button"
                onClick={handleCreateAccount}
                className="w-full rounded-3xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
              >
                Criar conta
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              <button
                type="button"
                onClick={() => setCreatingAccount(true)}
                className="w-full rounded-3xl border border-orange-500 bg-orange-50 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-100 transition-colors"
              >
                Criar conta
              </button>
              <button
                type="button"
                onClick={() => setLoggedIn(true)}
                className="w-full rounded-3xl bg-white border border-gray-200 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
              >
                Entrar
              </button>
            </div>
          )}
        </div>
      );
    }

    switch (selectedMenu) {
      case 'favorites':
        return (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-gray-900">Produtos favoritos</p>
            {favoriteProducts.map((product) => (
              <article key={product.id} className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
                    {product.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                    <p className="text-[11px] text-gray-500">{product.store}</p>
                  </div>
                  <span className="text-sm font-semibold text-orange-600">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                </div>
                <button className="mt-4 w-full rounded-3xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors">
                  Ver oferta
                </button>
              </article>
            ))}
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-gray-900">Histórico de pedidos</p>
            {orderHistory.map((order) => (
              <article key={order.id} className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">{order.store}</p>
                    <p className="text-[11px] text-gray-500">{order.date}</p>
                  </div>
                  <span className={`text-[11px] font-semibold ${order.status === 'Entregue' ? 'text-green-600' : 'text-orange-600'}`}>
                    {order.status}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-gray-900">Total: R$ {order.total.toFixed(2).replace('.', ',')}</p>
                <div className="mt-2 space-y-1 text-[11px] text-gray-600">
                  {order.items.map((item) => (
                    <div key={item} className="flex items-center justify-between gap-2">
                      <span>{item}</span>
                      <span className="text-gray-400">item</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-gray-900">Forma de pagamento</p>
            {methods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => handleSetActivePayment(method.id)}
                className={`w-full rounded-3xl border px-4 py-4 text-left transition-colors ${
                  method.active ? 'border-orange-500 bg-orange-50' : 'border-gray-100 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">{method.label}</p>
                    <p className="text-[11px] text-gray-500">{method.detail}</p>
                  </div>
                  {method.active ? <span className="rounded-full bg-orange-500 px-3 py-1 text-[10px] font-semibold text-white">Ativo</span> : null}
                </div>
              </button>
            ))}
            <button className="w-full rounded-3xl bg-white border border-gray-200 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
              Adicionar novo método
            </button>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-gray-900">Configurações</p>
            {settings.map((setting) => {
              const isDarkMode = setting.id === 'darkMode';
              const isEnabled = isDarkMode ? darkMode : setting.enabled;
              const actionText = isDarkMode
                ? darkMode
                  ? 'Clique para desativar o modo escuro'
                  : 'Clique para ativar o modo escuro'
                : setting.description;

              return (
                <button
                  key={setting.id}
                  type="button"
                  onClick={() => handleToggleSetting(setting.id)}
                  className="w-full rounded-3xl border border-gray-100 bg-white p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-gray-900">{setting.label}</p>
                      <p className="text-[11px] text-gray-500">{actionText}</p>
                    </div>
                    <span className={`text-[11px] font-semibold ${isEnabled ? 'text-green-600' : 'text-gray-400'}`}>
                      {isEnabled ? 'Ativado' : 'Desativado'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        );

      case 'help':
        return (
          <div className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-gray-900">Ajuda</p>
            <p className="mt-2 text-[12px] text-gray-600">Precisa de ajuda? Nossa central está disponível para esclarecer dúvidas sobre pedidos, pagamento e conta.</p>
            <div className="mt-4 space-y-3">
              <button className="w-full rounded-3xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors">
                Chat com suporte
              </button>
              <button className="w-full rounded-3xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                Perguntas frequentes
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Mais</p>
            <h1 className="text-lg font-bold text-gray-900">Perfil e configurações</h1>
          </div>
          <button
            type="button"
            onClick={loggedIn ? handleLogout : () => setLoggedIn(true)}
            className="rounded-3xl border border-gray-200 bg-white px-4 py-2 text-[11px] font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
          >
            {loggedIn ? 'Sair da conta' : 'Entrar'}
          </button>
        </div>
      </div>

      <div className="grid gap-4 px-4 py-4 lg:grid-cols-[280px_1fr] lg:px-6 xl:px-8">
        <aside className="hidden lg:flex flex-col gap-4">
          <section className="rounded-3xl bg-orange-500 p-4 text-white shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/20 text-2xl">
                <UserCircle size={28} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-orange-100 font-semibold">{loggedIn ? 'Olá, ' + accountName : 'Bem-vindo ao passaLa'}</p>
                <p className="text-xl font-bold mt-2">{loggedIn ? 'Sua conta está pronta' : 'Conecte-se para aproveitar'}</p>
                <p className="text-[12px] text-orange-100 mt-2">
                  {loggedIn
                    ? `Email: ${accountEmail}`
                    : 'Crie uma conta para acessar favoritos, pedidos e métodos de pagamento.'}
                </p>
              </div>
            </div>
          </section>

          {loggedIn ? (
            <div className="rounded-3xl bg-white border border-gray-100 overflow-hidden">
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedMenu(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-gray-50 transition-colors ${
                    index < menuItems.length - 1 ? 'border-b border-gray-100' : ''
                  } ${selectedMenu === item.id ? 'bg-orange-50' : ''}`}
                >
                  <item.icon size={20} className="text-orange-500" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{item.description}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : null}

          {!loggedIn ? (
            <div className="space-y-3 rounded-3xl border border-gray-100 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">Ainda não está conectado</p>
              <p className="text-[12px] text-gray-600">Crie sua conta para salvar favoritos, pedidos e formas de pagamento.</p>
              {creatingAccount ? (
                <div className="space-y-3">
                  <label className="block text-[11px] font-semibold text-gray-500">Nome completo</label>
                  <input
                    value={newAccountName}
                    onChange={(event) => setNewAccountName(event.target.value)}
                    className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-300"
                    placeholder="Seu nome"
                  />
                  <label className="block text-[11px] font-semibold text-gray-500">Email</label>
                  <input
                    value={newAccountEmail}
                    onChange={(event) => setNewAccountEmail(event.target.value)}
                    className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-300"
                    placeholder="email@exemplo.com"
                  />
                  <button
                    type="button"
                    onClick={handleCreateAccount}
                    className="w-full rounded-3xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                  >
                    Criar conta
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setCreatingAccount(true)}
                    className="w-full rounded-3xl border border-orange-500 bg-orange-50 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-100 transition-colors"
                  >
                    Criar conta
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoggedIn(true)}
                    className="w-full rounded-3xl bg-white border border-gray-200 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                  >
                    Entrar
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </aside>

        <div className="flex flex-col gap-4">
          <section className="rounded-3xl bg-orange-500 p-4 text-white shadow-sm lg:hidden">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/20 text-2xl">
                <UserCircle size={28} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-orange-100 font-semibold">{loggedIn ? 'Olá, ' + accountName : 'Bem-vindo ao passaLa'}</p>
                <p className="text-xl font-bold mt-2">{loggedIn ? 'Sua conta está pronta' : 'Conecte-se para aproveitar'}</p>
                <p className="text-[12px] text-orange-100 mt-2">
                  {loggedIn
                    ? `Email: ${accountEmail}`
                    : 'Crie uma conta para acessar favoritos, pedidos e métodos de pagamento.'}
                </p>
              </div>
            </div>
          </section>

          {loggedIn ? (
            <div className="rounded-3xl bg-white border border-gray-100 overflow-hidden lg:hidden">
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedMenu(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-gray-50 transition-colors ${
                    index < menuItems.length - 1 ? 'border-b border-gray-100' : ''
                  } ${selectedMenu === item.id ? 'bg-orange-50' : ''}`}
                >
                  <item.icon size={20} className="text-orange-500" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{item.description}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : null}

          {renderSection()}
        </div>
      </div>
    </main>
  );
}
