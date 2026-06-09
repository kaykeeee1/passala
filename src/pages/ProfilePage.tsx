import { useState } from 'react';
import { Lock, LogOut } from 'lucide-react';

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [name, setName] = useState('Mariana Silva');
  const [email, setEmail] = useState('maria@passala.com');
  const [phone, setPhone] = useState('+55 11 91234-5678');
  const [address, setAddress] = useState('Rua das Flores, 123, Registro, SP');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSaveProfile = () => {
    setIsEditing(false);
    setMessage('Perfil atualizado com sucesso.');
  };

  const handleSavePassword = () => {
    if (!newPassword || !confirmPassword) {
      setMessage('Preencha os campos de senha.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage('As senhas não coincidem.');
      return;
    }

    setIsChangingPassword(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setMessage('Senha alterada com sucesso.');
  };

  const handleLogout = () => {
    setIsLoggedOut(true);
    setMessage('Você saiu da conta.');
  };

  const handleReturnToLogin = () => {
    setIsLoggedOut(false);
    setMessage('Volte quando quiser.');
  };

  if (isLoggedOut) {
    return (
      <main className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-gray-100 px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Perfil</p>
              <h1 className="text-lg font-bold text-gray-900">Você saiu</h1>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 px-4 py-4">
          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm text-center">
            <p className="text-sm font-semibold text-gray-900">Sessão encerrada</p>
            <p className="mt-2 text-[11px] text-gray-500">Volte à tela de login para acessar sua conta novamente.</p>
            <button
              type="button"
              onClick={handleReturnToLogin}
              className="mt-4 inline-flex items-center justify-center rounded-3xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
            >
              Voltar à tela de login
            </button>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-orange-500 font-semibold">Perfil</p>
            <h1 className="text-lg font-bold text-gray-900">Minha conta</h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsChangingPassword(false);
              setIsEditing(true);
              setMessage('');
            }}
            className="rounded-3xl border border-gray-200 bg-white px-4 py-2 text-[11px] font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
          >
            Editar perfil
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 py-4">
        {message ? (
          <section className="rounded-3xl bg-emerald-50 border border-emerald-100 p-4 text-emerald-900">
            {message}
          </section>
        ) : null}

        {isEditing ? (
          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
            <p className="text-sm font-semibold text-gray-900">Editar perfil</p>
            <div className="mt-4 space-y-3">
              <label className="block text-[11px] font-semibold text-gray-500">Nome</label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <label className="block text-[11px] font-semibold text-gray-500">E-mail</label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <label className="block text-[11px] font-semibold text-gray-500">Telefone</label>
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <label className="block text-[11px] font-semibold text-gray-500">Endereço</label>
              <input
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="flex-1 rounded-3xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                >
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 rounded-3xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </section>
        ) : null}

        {!isEditing ? (
          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 overflow-hidden rounded-3xl bg-orange-50 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                  alt="Foto do usuário"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{name}</p>
                <p className="text-[11px] text-gray-500 mt-1">{email}</p>
                <p className="text-[11px] text-gray-500 mt-1">{phone}</p>
                <p className="text-[11px] text-gray-500 mt-1">{address}</p>
              </div>
            </div>
          </section>
        ) : null}

        {!isEditing ? (
          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsChangingPassword(true);
                  setMessage('');
                }}
                className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-left text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-between"
              >
                <span className="flex items-center gap-3">
                  <Lock size={18} className="text-orange-500" />
                  Alterar senha
                </span>
                <span className="text-[11px] text-gray-500">Proteja sua conta</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-3xl border border-red-100 bg-red-50 px-4 py-3 text-left text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors flex items-center justify-between"
              >
                <span className="flex items-center gap-3">
                  <LogOut size={18} className="text-red-600" />
                  Sair
                </span>
                <span className="text-[11px] text-red-600">Voltar à tela de login</span>
              </button>
            </div>
          </section>
        ) : null}

        {isChangingPassword ? (
          <section className="rounded-3xl bg-white border border-gray-100 p-4 shadow-sm">
            <p className="text-sm font-semibold text-gray-900">Alterar senha</p>
            <div className="mt-4 space-y-3">
              <label className="block text-[11px] font-semibold text-gray-500">Senha atual</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <label className="block text-[11px] font-semibold text-gray-500">Nova senha</label>
              <input
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <label className="block text-[11px] font-semibold text-gray-500">Confirmar senha</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-orange-300"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSavePassword}
                  className="flex-1 rounded-3xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                >
                  Salvar senha
                </button>
                <button
                  type="button"
                  onClick={() => setIsChangingPassword(false)}
                  className="flex-1 rounded-3xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
