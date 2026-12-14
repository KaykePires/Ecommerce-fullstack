import { Link } from "react-router-dom";
import { LogOut, Search, Shield, ShoppingBag, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
}

export function Header({ search, onSearchChange, cartCount }: HeaderProps) {
  const { user, isAuthenticated, isAdmin, signOut } = useAuth();
  const displayName = user?.email ? user.email.split("@")[0] : "";

  return (
    <header className="sticky top-0 z-30 border-b border-[#DFE7F6] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-4 px-5 xl:px-0">
        {/* Marca + Navegação */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M13 2 4.5 13.5h6L9 22l10.5-12h-6L13 2Z" />
              </svg>
            </span>
            <span className="text-base font-bold tracking-tight text-[#070B18]">
              Cobalt Pulse
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link to="/" className="font-semibold text-[#2563EB]">
              Início
            </Link>
            <a
              href="#catalogo"
              className="font-medium text-[#475569] transition hover:text-[#070B18]"
            >
              Catálogo
            </a>
            <a
              href="#categorias"
              className="font-medium text-[#475569] transition hover:text-[#070B18]"
            >
              Categorias
            </a>
            <a
              href="#engenharia"
              className="font-medium text-[#475569] transition hover:text-[#070B18]"
            >
              Engenharia
            </a>
          </nav>
        </div>

        {/* Busca + Sessão + Sacola */}
        <div className="flex items-center gap-2.5">
          <div className="hidden h-9 w-60 items-center gap-2 rounded-md border border-[#DFE7F6] bg-[#F8FAFF] px-3 focus-within:border-[#2563EB] focus-within:bg-white sm:flex">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={({ target }) => onSearchChange(target.value)}
              placeholder="Buscar hardware..."
              className="w-full bg-transparent text-xs text-[#070B18] placeholder-[#64748B] outline-none"
            />
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-md border border-[#DFE7F6] bg-[#F8FAFF] px-2.5 py-1.5 sm:flex">
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#EEF3FF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB]">
                    <Shield className="h-2.5 w-2.5" />
                    ADMIN
                  </span>
                )}
                <span className="max-w-30 truncate text-xs font-medium text-[#070B18]">
                  {displayName}
                </span>
              </div>

              <button
                type="button"
                onClick={signOut}
                title="Sair da conta"
                className="flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-2.5 text-xs font-medium text-[#475569] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex h-9 items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-semibold text-[#070B18] transition hover:border-[#C1D0EE] hover:bg-[#F8FAFF]"
            >
              <User className="h-3.5 w-3.5 text-[#475569]" />
              <span>Entrar</span>
            </Link>
          )}

          <a
            href="#catalogo"
            className="flex h-9 items-center gap-2 rounded-md bg-[#070B18] px-3 text-xs font-semibold text-[#F8FAFC] transition hover:bg-[#15203B]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sacola</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded bg-[#2563EB] px-1 font-mono text-[10.5px] text-white">
              {cartCount}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
