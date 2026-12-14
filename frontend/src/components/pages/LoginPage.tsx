import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signIn({ email, password });
      navigate("/");
    } catch {
      setError("E-mail ou senha inválidos");
    }
  };
  return (
    <div className="flex min-h-screen w-full flex-col justify-between bg-white font-sans text-[#070B18]">
      {/* Topo */}
      <header className="flex h-16 w-full items-center justify-between border-b border-[#DFE7F6] px-5 sm:px-16">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M13 2 4.5 13.5h6L9 22l10.5-12h-6L13 2Z" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-[#070B18]">
            Cobalt Pulse
          </span>
        </div>

        <Link
          to="/"
          className="rounded-md border border-[#DFE7F6] bg-[#F8FAFF] px-3 py-1.5 text-xs font-medium text-[#475569] transition hover:border-[#C1D0EE] hover:text-[#070B18]"
        >
          ← Voltar para a loja
        </Link>
      </header>

      {/* Card centralizado de Login */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-120 overflow-hidden rounded-2xl border border-[#DFE7F6] bg-white shadow-[0_12px_36px_rgba(7,11,24,0.06)]">
          {/* Abas Entrar | Criar conta */}
          <div className="grid grid-cols-2 bg-[#F8FAFF]">
            <button
              type="button"
              className="h-13 border-b-2 border-[#2563EB] bg-white text-[15px] font-bold text-[#2563EB]"
            >
              Entrar
            </button>
            <Link
              to="/register"
              className="flex h-13 items-center justify-center border-b border-[#DFE7F6] text-[15px] font-bold text-[#64748B] transition hover:text-[#070B18]"
            >
              Criar conta
            </Link>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-9">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-[#070B18]">
                Boas-vindas de volta
              </h1>
              <p className="text-sm text-[#475569]">
                Entre com seu e-mail ou conta conectada.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                <div className="flex items-start gap-2">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="mt-0.5 shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{error}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setError("")}
                  aria-label="Fechar aviso"
                  className="cursor-pointer text-red-500 transition hover:text-red-800"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="username"
                className="block text-xs font-semibold text-[#070B18]"
              >
                E-mail ou usuário
              </label>
              <input
                id="username"
                type="text"
                value={email}
                placeholder="voce@exemplo.com"
                onChange={({ target }) => {
                  setEmail(target.value);
                  if (error) setError("");
                }}
                className={`h-11 w-full rounded-lg border bg-[#F8FAFF] px-3.5 text-sm text-[#070B18] placeholder-[#64748B] outline-none transition focus:bg-white focus:ring-2 ${
                  error
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-[#C1D0EE] focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold text-[#070B18]"
                >
                  Senha
                </label>
                <a
                  href="/recuperar-senha"
                  className="text-xs font-medium text-[#2563EB] hover:underline"
                >
                  Esqueceu a senha?
                </a>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                placeholder="Digite sua senha"
                onChange={({ target }) => {
                  setPassword(target.value);
                  if (error) setError("");
                }}
                className={`h-11 w-full rounded-lg border bg-[#F8FAFF] px-3.5 text-sm text-[#070B18] placeholder-[#64748B] outline-none transition focus:bg-white focus:ring-2 ${
                  error
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-[#C1D0EE] focus:border-[#2563EB] focus:ring-[#2563EB]/20"
                }`}
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-[#475569]">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[#C1D0EE] accent-[#2563EB]"
              />
              Manter conectado neste dispositivo
            </label>

            <button
              type="submit"
              className="h-11.5 w-full cursor-pointer rounded-lg bg-[#2563EB] text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.99]"
            >
              Entrar
            </button>

            <div className="flex items-center gap-3 pt-1">
              <div className="h-px flex-1 bg-[#DFE7F6]" />
              <span className="text-xs text-[#64748B]">ou continue com</span>
              <div className="h-px flex-1 bg-[#DFE7F6]" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                className="flex h-10.5 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#C1D0EE] bg-white text-xs font-semibold text-[#070B18] transition hover:bg-[#F8FAFF]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
                  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24z" />
                  <path fill="#FBBC05" d="M5.2 14.2a7.2 7.2 0 0 1 0-4.4V6.7H1.2a12 12 0 0 0 0 10.6l4-3.1z" />
                  <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5A11.9 11.9 0 0 0 12 0 12 12 0 0 0 1.2 6.7l4 3.1c.9-2.9 3.6-5 6.8-5z" />
                </svg>
                Google
              </button>

              <button
                type="button"
                className="flex h-10.5 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#C1D0EE] bg-white text-xs font-semibold text-[#070B18] transition hover:bg-[#F8FAFF]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#070B18">
                  <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
                </svg>
                GitHub
              </button>
            </div>
          </form>
        </div>

        {/* Rodapé enxuto */}
        <footer className="mt-6 flex w-full max-w-120 items-center justify-between text-xs text-[#64748B]">
          <span>© 2026 Cobalt Pulse</span>
          <div className="flex items-center gap-5">
            <a href="/ajuda" className="hover:text-[#070B18]">Ajuda</a>
            <a href="/privacidade" className="hover:text-[#070B18]">Privacidade</a>
            <a href="/termos" className="hover:text-[#070B18]">Termos</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

