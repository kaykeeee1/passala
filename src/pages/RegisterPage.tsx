import { useState } from 'react';
import { ArrowRight, UserRound } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
}

export function RegisterPage({ onSwitchToLogin }: RegisterPageProps) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    setIsSubmitting(true);

    const result = await register(name, email, password);

    if (result) {
      setError(result);
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[linear-gradient(135deg,#fff7ed_0%,#fffaf5_35%,#ffffff_100%)] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-screen-xl items-center justify-center px-4 py-8 lg:px-8">
        <section className="grid w-full overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[1.02fr_0.98fr]">
          <article className="bg-gradient-to-br from-orange-500 via-amber-400 to-orange-400 p-6 text-white lg:p-8">
            <p className="text-[11px] uppercase tracking-[0.35em] text-orange-100">Cadastro</p>
            <h1 className="mt-4 text-3xl font-bold lg:text-4xl">Crie sua conta e aproveite o app com autenticação simulada.</h1>
            <p className="mt-4 max-w-md text-sm text-orange-50/90">Nesta etapa, os dados ficam apenas em memória local para demonstrar o fluxo de inscrição sem backend.</p>
            <div className="mt-6 rounded-3xl bg-white/12 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <UserRound size={18} />
                <span className="text-sm font-medium">Crie sua conta em poucos passos</span>
              </div>
            </div>
          </article>

          <article className="p-6 lg:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-orange-500 font-semibold">Registro</p>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Criar conta</h2>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-semibold text-orange-700 dark:bg-slate-800 dark:text-orange-200">Mock</span>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">
                Nome completo
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-orange-300 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="Seu nome"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">
                E-mail
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-orange-300 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="seu@email.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">
                Senha
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-orange-300 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="Mínimo 6 caracteres"
                  autoComplete="new-password"
                  required
                />
              </label>

              <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-300">
                Confirmar senha
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="mt-2 w-full rounded-3xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-orange-300 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="Repita a senha"
                  autoComplete="new-password"
                  required
                />
              </label>

              {error ? (
                <p className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">{error}</p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-orange-200"
              >
                {isSubmitting ? 'Criando conta...' : 'Criar conta'}
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="mt-6 text-center text-[12px] text-gray-500 dark:text-slate-300">
              Já possui conta?{' '}
              <button type="button" onClick={onSwitchToLogin} className="font-semibold text-orange-500 hover:underline">Fazer login</button>
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
