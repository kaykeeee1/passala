import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LoginPageProps {
  onSwitchToRegister: () => void;
}

export function LoginPage({ onSwitchToRegister }: LoginPageProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('maria@passala.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await login(email, password);

    if (result) {
      setError(result);
      setIsSubmitting(false);
      return;
    }
  };

  return (
    <main className="min-h-screen w-full bg-[linear-gradient(135deg,#fff7ed_0%,#fffaf5_35%,#ffffff_100%)] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-screen-xl items-center justify-center px-4 py-8 lg:px-8">
        <section className="grid w-full overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400 p-6 text-white lg:p-8">
            <p className="text-[11px] uppercase tracking-[0.35em] text-orange-100">passaLa</p>
            <h1 className="mt-4 text-3xl font-bold lg:text-4xl">Entre para continuar sua rotina de compras.</h1>
            <p className="mt-4 max-w-md text-sm text-orange-50/90">A autenticação desta tela é simulada com dados mockados para validar o fluxo de login e cadastro.</p>
            <div className="mt-6 space-y-3 rounded-3xl bg-white/12 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} />
                <span className="text-sm font-medium">Acesso rápido e seguro</span>
              </div>
              <div className="text-[12px] text-orange-50/90">Use o usuário demo: maria@passala.com / 123456</div>
            </div>
          </article>

          <article className="p-6 lg:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-orange-500 font-semibold">Login</p>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Bem-vindo de volta</h2>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-semibold text-orange-700 dark:bg-slate-800 dark:text-orange-200">Simulado</span>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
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
                  placeholder="Sua senha"
                  autoComplete="current-password"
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
                {isSubmitting ? 'Entrando...' : 'Entrar'}
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="mt-6 text-center text-[12px] text-gray-500 dark:text-slate-300">
              Ainda não tem conta?{' '}
              <button type="button" onClick={onSwitchToRegister} className="font-semibold text-orange-500 hover:underline">Criar conta</button>
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
